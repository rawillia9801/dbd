import type {
  BuilderAnswers,
  BuilderAnswerValue,
  DocumentTypeKey,
  RenderedDocument,
  TemplateSection,
} from "@/lib/document-model";
import { getStateOverlay, getTemplate } from "@/lib/document-templates";

const defaultBrand = {
  businessName: "Rose & Ridge Kennels",
  kennelName: "Rose & Ridge",
  contact: "contracts@dogbreederdocs.online",
  footer: "Prepared in DogBreederDocs.online. Review with qualified counsel before use.",
};

function answerToText(value: BuilderAnswerValue) {
  if (Array.isArray(value)) return value.filter(Boolean).join(", ");
  if (value === undefined || value === null || value === "") return "";
  return String(value);
}

function formatCurrency(value: BuilderAnswerValue) {
  const numeric = Number(value || 0);
  if (!Number.isFinite(numeric) || numeric <= 0) return "$0.00";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(numeric);
}

function renderClauseBlock(section: TemplateSection, answers: BuilderAnswers, blockId: string) {
  const block = section.clauseBlocks.find((item) => item.id === blockId);
  if (!block) return "";

  const value = answers[block.id] ?? block.defaultValue;
  if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) return "";

  if (block.inputType === "currency") {
    return `${block.title}: ${formatCurrency(value)}.`;
  }

  if (block.inputType === "number") {
    return `${block.title}: ${answerToText(value)} days.`;
  }

  if (block.inputType === "text" || block.inputType === "textarea" || block.inputType === "date") {
    return `${block.title}: ${answerToText(value)}.`;
  }

  if (block.inputType === "single") {
    const selected = block.options?.find((option) => option.id === value);
    return selected?.clauseText ?? "";
  }

  if (block.inputType === "multi" && Array.isArray(value)) {
    return value
      .map((selectedId) => block.options?.find((option) => option.id === selectedId)?.clauseText)
      .filter(Boolean)
      .join(" ");
  }

  return "";
}

function renderSection(section: TemplateSection, answers: BuilderAnswers, state: string, documentType: DocumentTypeKey) {
  const overlay = getStateOverlay(state, documentType);
  const overlayClauses = overlay?.clauses.filter((clause) => clause.sectionId === section.id).map((clause) => clause.text) ?? [];
  const clauseText = section.clauseBlocks
    .map((block) => renderClauseBlock(section, answers, block.id))
    .filter(Boolean);
  const enabled = section.required || clauseText.length > 0 || overlayClauses.length > 0;

  return {
    id: section.id,
    title: section.title,
    enabled,
    text: [section.baseText, ...clauseText, ...overlayClauses].filter(Boolean).join("\n\n"),
  };
}

export function assembleDocument({
  documentType,
  state,
  answers,
  organizationName = defaultBrand.businessName,
}: {
  documentType: DocumentTypeKey;
  state: string;
  answers: BuilderAnswers;
  organizationName?: string;
}): RenderedDocument {
  const template = getTemplate(documentType);
  const overlay = getStateOverlay(state, documentType);

  return {
    title: `${state} ${template.name}`,
    state,
    documentType: template.name,
    preparedFor: organizationName,
    sections: template.sections
      .sort((a, b) => a.order - b.order)
      .map((section) => renderSection(section, answers, state, documentType))
      .filter((section) => section.enabled),
    disclaimer:
      overlay?.notice ??
      "This AI-assisted breeder document is a structured drafting aid and not a substitute for legal advice from licensed counsel in the relevant jurisdiction.",
  };
}

export function getInitialAnswers(documentType: DocumentTypeKey): BuilderAnswers {
  const template = getTemplate(documentType);
  return template.sections.reduce<BuilderAnswers>((answers, section) => {
    section.clauseBlocks.forEach((block) => {
      if (block.defaultValue !== undefined) answers[block.id] = block.defaultValue;
      if (block.inputType === "multi") answers[block.id] = [];
      if (block.inputType === "single" && block.required && block.options?.[0]) answers[block.id] = block.options[0].id;
    });
    return answers;
  }, {});
}

export function renderDocumentAsHtml(document: RenderedDocument) {
  const sections = document.sections
    .map(
      (section) => `
        <section class="doc-section">
          <h2>${section.title}</h2>
          ${section.text
            .split("\n\n")
            .map((paragraph) => `<p>${paragraph}</p>`)
            .join("")}
        </section>
      `,
    )
    .join("");

  return `
    <article class="breeder-document">
      <header>
        <p class="eyebrow">${document.preparedFor}</p>
        <h1>${document.title}</h1>
        <p>${document.documentType} · ${document.state}</p>
      </header>
      ${sections}
      <footer>${document.disclaimer}</footer>
    </article>
  `;
}
