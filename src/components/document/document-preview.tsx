import type { RenderedDocument } from "@/lib/document-model";
import { Badge } from "@/components/ui/panel";

export function DocumentPreview({ document }: { document: RenderedDocument }) {
  return (
    <article className="h-full overflow-auto rounded-lg border border-[#d5cab8] bg-[#fffdf8] p-6 text-[#2a2f2b] shadow-[0_24px_60px_rgba(49,66,54,0.10)]">
      <header className="border-b border-[#d7cdbf] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6f765f]">{document.preparedFor}</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">{document.title}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge className="border-[#c8d2c2] bg-[#edf3ea] text-[#4e6150]">{document.documentType}</Badge>
          <Badge className="border-[#d8ccba] bg-[#f7f1e6] text-[#765f3f]">{document.state}</Badge>
        </div>
      </header>
      <div className="space-y-6 py-6">
        {document.sections.map((section) => (
          <section key={section.id}>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#5e684f]">{section.title}</h3>
            <div className="mt-3 space-y-3 text-sm leading-7 text-[#31372f]">
              {section.text.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer className="border-t border-[#d7cdbf] pt-4 text-xs leading-6 text-[#727765]">{document.disclaimer}</footer>
    </article>
  );
}
