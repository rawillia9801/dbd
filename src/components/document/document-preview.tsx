import type { RenderedDocument } from "@/lib/document-model";
import { Badge } from "@/components/ui/panel";

export function DocumentPreview({ document }: { document: RenderedDocument }) {
  return (
    <article className="h-full overflow-auto rounded-lg border border-white/10 bg-[#f7f2e8] p-6 text-stone-950 shadow-2xl">
      <header className="border-b border-stone-300 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">{document.preparedFor}</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">{document.title}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge className="border-stone-300 bg-stone-900 text-stone-50">{document.documentType}</Badge>
          <Badge className="border-stone-300 bg-white text-stone-700">{document.state}</Badge>
        </div>
      </header>
      <div className="space-y-6 py-6">
        {document.sections.map((section) => (
          <section key={section.id}>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-stone-700">{section.title}</h3>
            <div className="mt-3 space-y-3 text-sm leading-7 text-stone-800">
              {section.text.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer className="border-t border-stone-300 pt-4 text-xs leading-6 text-stone-600">{document.disclaimer}</footer>
    </article>
  );
}
