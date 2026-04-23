import { NextResponse, type NextRequest } from "next/server";
import { createElement } from "react";
import { pdf } from "@react-pdf/renderer";
import { BreederPdfDocument } from "@/lib/pdf-document";
import { assembleDocument, getInitialAnswers } from "@/lib/document-engine";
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

  const pdfTree = createElement(BreederPdfDocument, { document }) as Parameters<typeof pdf>[0];
  const blob = await pdf(pdfTree).toBlob();
  const bytes = await blob.arrayBuffer();

  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${state.toLowerCase().replace(/\s+/g, "-")}-${documentType}.pdf"`,
    },
  });
}
