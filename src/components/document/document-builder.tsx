"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Copy, Download, FileText, Save, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { Badge, Panel } from "@/components/ui/panel";
import { documentTypes, usStates } from "@/lib/constants";
import { assembleDocument, getInitialAnswers, renderDocumentAsHtml } from "@/lib/document-engine";
import type { BuilderAnswers, BuilderAnswerValue, ClauseBlock, DocumentTypeKey } from "@/lib/document-model";
import { getTemplate } from "@/lib/document-templates";
import { currentOrganization } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { DocumentPreview } from "@/components/document/document-preview";

function normalizeValue(block: ClauseBlock, value: string): BuilderAnswerValue {
  if (block.inputType === "number") return Number(value);
  if (block.inputType === "currency") return value.replace(/[^0-9.]/g, "");
  return value;
}

function BlockInput({
  block,
  value,
  onChange,
}: {
  block: ClauseBlock;
  value: BuilderAnswerValue;
  onChange: (value: BuilderAnswerValue) => void;
}) {
  if (block.inputType === "single") {
    return (
      <div className="grid gap-3">
        {block.options?.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={cn(
              "rounded-lg border p-4 text-left transition",
              value === option.id
                ? "border-amber-300/60 bg-amber-300/10 shadow-[0_0_24px_rgba(245,190,87,0.12)]"
                : "border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/[0.05]",
            )}
          >
            <span className="flex items-center justify-between gap-4">
              <span className="font-semibold text-stone-100">{option.label}</span>
              {option.plan ? <Badge>{option.plan}</Badge> : null}
            </span>
            <span className="mt-2 block text-sm leading-6 text-stone-400">{option.description}</span>
          </button>
        ))}
      </div>
    );
  }

  if (block.inputType === "multi") {
    const selected = Array.isArray(value) ? value : [];
    return (
      <div className="grid gap-3">
        {block.options?.map((option) => {
          const active = selected.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(active ? selected.filter((id) => id !== option.id) : [...selected, option.id])}
              className={cn(
                "rounded-lg border p-4 text-left transition",
                active ? "border-amber-300/60 bg-amber-300/10" : "border-white/10 bg-black/20 hover:border-white/20",
              )}
            >
              <span className="font-semibold text-stone-100">{option.label}</span>
              <span className="mt-2 block text-sm leading-6 text-stone-400">{option.description}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (block.inputType === "textarea") {
    return <Textarea value={String(value ?? "")} placeholder={block.placeholder} onChange={(event) => onChange(event.target.value)} />;
  }

  return (
    <Input
      type={block.inputType === "number" || block.inputType === "currency" ? "number" : block.inputType === "date" ? "date" : "text"}
      value={String(value ?? "")}
      placeholder={block.placeholder}
      onChange={(event) => onChange(normalizeValue(block, event.target.value))}
    />
  );
}

export function DocumentBuilder() {
  const [state, setState] = useState(currentOrganization.state);
  const [documentType, setDocumentType] = useState<DocumentTypeKey>("puppy_purchase");
  const [answers, setAnswers] = useState<BuilderAnswers>(() => getInitialAnswers("puppy_purchase"));
  const [activeSectionId, setActiveSectionId] = useState("parties");
  const [editableHtml, setEditableHtml] = useState("");

  const template = getTemplate(documentType);
  const activeSection = template.sections.find((section) => section.id === activeSectionId) ?? template.sections[0];

  const renderedDocument = useMemo(
    () =>
      assembleDocument({
        documentType,
        state,
        answers,
        organizationName: currentOrganization.name,
      }),
    [answers, documentType, state],
  );

  const answeredBlocks = template.sections.flatMap((section) => section.clauseBlocks).filter((block) => {
    const value = answers[block.id];
    return Array.isArray(value) ? value.length > 0 : value !== undefined && value !== "";
  }).length;
  const totalBlocks = template.sections.flatMap((section) => section.clauseBlocks).length;
  const progress = Math.round((answeredBlocks / Math.max(totalBlocks, 1)) * 100);

  function updateAnswer(blockId: string, value: BuilderAnswerValue) {
    setAnswers((current) => ({ ...current, [blockId]: value }));
  }

  function changeDocumentType(nextType: DocumentTypeKey) {
    setDocumentType(nextType);
    setAnswers(getInitialAnswers(nextType));
    setActiveSectionId(getTemplate(nextType).sections[0].id);
  }

  function saveEditableVersion() {
    setEditableHtml(renderDocumentAsHtml(renderedDocument));
  }

  return (
    <div className="grid min-h-[calc(100vh-8rem)] gap-5 xl:grid-cols-[280px_minmax(0,1fr)_480px]">
      <Panel className="p-4">
        <div className="flex items-center gap-2 text-amber-200">
          <Sparkles size={17} />
          <p className="text-sm font-semibold">Guided AI Builder</p>
        </div>
        <div className="mt-5 space-y-4">
          <div className="space-y-2">
            <Label>State</Label>
            <Select value={state} onChange={(event) => setState(event.target.value)}>
              {usStates.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Document type</Label>
            <Select value={documentType} onChange={(event) => changeDocumentType(event.target.value as DocumentTypeKey)}>
              {documentTypes.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.name}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Completion</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-amber-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <nav className="mt-6 grid gap-2">
          {template.sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSectionId(section.id)}
              className={cn(
                "rounded-md border px-3 py-3 text-left text-sm transition",
                activeSectionId === section.id
                  ? "border-amber-300/50 bg-amber-300/10 text-stone-50"
                  : "border-white/10 bg-black/20 text-stone-400 hover:text-stone-100",
              )}
            >
              <span className="flex items-center gap-2">
                {section.required ? <CheckCircle2 size={15} className="text-amber-200" /> : <FileText size={15} />}
                {section.title}
              </span>
            </button>
          ))}
        </nav>
      </Panel>

      <Panel className="flex flex-col overflow-hidden">
        <div className="border-b border-white/10 p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge>{template.category}</Badge>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-50">{activeSection.title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-400">{activeSection.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={saveEditableVersion}>
                <Save size={16} />
                Save draft
              </Button>
              <Button variant="secondary">
                <Copy size={16} />
                Save preset
              </Button>
              <Button>
                <Download size={16} />
                Export
              </Button>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-5 overflow-auto p-5">
          {activeSection.clauseBlocks.map((block) => (
            <div key={block.id} className="rounded-lg border border-white/10 bg-black/20 p-5">
              <div className="mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-stone-50">{block.prompt}</h3>
                  {block.required ? <Badge>Required</Badge> : <Badge className="border-white/10 bg-white/[0.04] text-stone-300">Optional</Badge>}
                </div>
                {block.helperText ? <p className="mt-2 text-sm leading-6 text-stone-400">{block.helperText}</p> : null}
              </div>
              <BlockInput block={block} value={answers[block.id]} onChange={(value) => updateAnswer(block.id, value)} />
            </div>
          ))}
          <div className="rounded-lg border border-amber-300/20 bg-amber-300/10 p-5">
            <p className="text-sm font-semibold text-amber-100">Assistant guidance</p>
            <p className="mt-2 text-sm leading-6 text-stone-300">
              The live preview is assembled from required sections, selected clause options, custom breeder language, and any state-aware overlay available for {state}. Final documents should be reviewed by qualified counsel before customer use.
            </p>
          </div>
          {editableHtml ? (
            <div className="rounded-lg border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold text-stone-100">Editable HTML snapshot saved</p>
              <Textarea className="mt-3 min-h-48 font-mono text-xs" value={editableHtml} onChange={(event) => setEditableHtml(event.target.value)} />
            </div>
          ) : null}
        </div>
      </Panel>

      <div className="min-h-[700px]">
        <DocumentPreview document={renderedDocument} />
      </div>
    </div>
  );
}
