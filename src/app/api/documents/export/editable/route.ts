import { NextResponse, type NextRequest } from "next/server";
import { assembleDocument, getInitialAnswers, renderDocumentAsHtml } from "@/lib/document-engine";
import type { DocumentTypeKey } from "@/lib/document-model";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const documentType = (params.get("type") ?? "puppy_purchase") as DocumentTypeKey;
  const state = params.get("state") ?? "Virginia";

  const document = assembleDocument({
    documentType,
    state,
    answers: getInitialAnswers(documentType),
    organizationName: "Rose & Ridge Kennels",
  });

  const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${document.title}</title>
    <style>
      body { margin: 0; background: #f7f2e8; color: #201a14; font-family: Georgia, "Times New Roman", serif; }
      .breeder-document { max-width: 760px; margin: 0 auto; padding: 56px; background: #fffaf0; min-height: 100vh; }
      header { border-bottom: 1px solid #c9baa0; padding-bottom: 24px; margin-bottom: 28px; }
      .eyebrow { text-transform: uppercase; letter-spacing: .18em; color: #8a6325; font-size: 12px; font-weight: 700; }
      h1 { font-size: 34px; margin: 12px 0 8px; }
      h2 { font-size: 15px; text-transform: uppercase; letter-spacing: .12em; margin-top: 28px; }
      p { line-height: 1.75; }
      footer { border-top: 1px solid #c9baa0; margin-top: 36px; padding-top: 18px; font-size: 12px; color: #6a6258; }
    </style>
  </head>
  <body>${renderDocumentAsHtml(document)}</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="${state.toLowerCase().replace(/\s+/g, "-")}-${documentType}.html"`,
    },
  });
}
