import type { DocumentStatus, DocumentTypeKey } from "@/lib/document-model";

export const currentOrganization = {
  id: "org_demo",
  name: "Rose & Ridge Kennels",
  plan: "Professional",
  state: "Virginia",
  documentsThisMonth: 38,
  documentLimit: 150,
  presetLimit: 25,
};

export const generatedDocuments: Array<{
  id: string;
  title: string;
  type: string;
  typeKey: DocumentTypeKey;
  state: string;
  status: DocumentStatus;
  updatedAt: string;
  version: number;
  exports: string[];
  preset?: string;
}> = [
  {
    id: "doc_1001",
    title: "Virginia Puppy Purchase Agreement - Iris Litter",
    type: "Puppy Purchase Agreement",
    typeKey: "puppy_purchase",
    state: "Virginia",
    status: "finalized",
    updatedAt: "2026-04-20T14:30:00Z",
    version: 4,
    exports: ["PDF", "Editable HTML"],
    preset: "Virginia companion puppy master",
  },
  {
    id: "doc_1002",
    title: "Tennessee Payment Plan Agreement - Maple",
    type: "Payment Plan Agreement",
    typeKey: "payment_plan",
    state: "Tennessee",
    status: "draft",
    updatedAt: "2026-04-18T10:10:00Z",
    version: 2,
    exports: ["Editable HTML"],
    preset: "TN installment plan",
  },
  {
    id: "doc_1003",
    title: "Florida Health Guarantee - Standard",
    type: "Health Guarantee",
    typeKey: "health_guarantee",
    state: "Florida",
    status: "in_review",
    updatedAt: "2026-04-14T17:45:00Z",
    version: 3,
    exports: ["PDF"],
  },
];

export const documentPresets = [
  {
    id: "preset_va_puppy",
    name: "Virginia companion puppy master",
    documentType: "Puppy Purchase Agreement",
    state: "Virginia",
    defaultPreset: true,
    updatedAt: "2026-04-19T12:00:00Z",
    clauses: 14,
  },
  {
    id: "preset_tn_payment",
    name: "TN installment plan",
    documentType: "Payment Plan Agreement",
    state: "Tennessee",
    defaultPreset: false,
    updatedAt: "2026-04-17T16:15:00Z",
    clauses: 9,
  },
  {
    id: "preset_limited_registration",
    name: "Limited registration - pet homes",
    documentType: "Limited Registration Agreement",
    state: "All states",
    defaultPreset: true,
    updatedAt: "2026-04-08T09:30:00Z",
    clauses: 7,
  },
];

export const auditHighlights = [
  "State overlay applied to Virginia puppy agreement",
  "PDF export generated for Iris Litter",
  "Professional plan feature gate checked for editable export",
  "Preset duplicated from Limited registration - pet homes",
];
