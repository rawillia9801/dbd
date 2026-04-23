export type OrganizationRole = "platform_owner" | "breeder_owner" | "breeder_staff";

export type DocumentStatus = "draft" | "in_review" | "finalized" | "archived";

export type DocumentTypeKey =
  | "puppy_purchase"
  | "deposit"
  | "health_guarantee"
  | "payment_plan"
  | "limited_registration"
  | "full_breeding_rights"
  | "spay_neuter"
  | "return_rehoming"
  | "stud_service"
  | "co_ownership"
  | "transportation_delivery"
  | "waitlist"
  | "kennel_policy";

export type ClauseInputType = "single" | "multi" | "number" | "text" | "textarea" | "currency" | "date";

export type ClauseOption = {
  id: string;
  label: string;
  description: string;
  clauseText: string;
  plan?: "starter" | "professional" | "elite";
};

export type ClauseBlock = {
  id: string;
  title: string;
  prompt: string;
  inputType: ClauseInputType;
  required: boolean;
  helperText?: string;
  options?: ClauseOption[];
  placeholder?: string;
  defaultValue?: string | number | boolean;
};

export type TemplateSection = {
  id: string;
  title: string;
  description: string;
  order: number;
  required: boolean;
  clauseBlocks: ClauseBlock[];
  baseText: string;
};

export type DocumentTemplate = {
  key: DocumentTypeKey;
  name: string;
  category: string;
  description: string;
  starterEligible: boolean;
  sections: TemplateSection[];
};

export type StateOverlay = {
  state: string;
  documentType?: DocumentTypeKey;
  title: string;
  notice: string;
  clauses: Array<{
    sectionId: string;
    text: string;
  }>;
};

export type BuilderAnswerValue = string | number | boolean | string[] | undefined;

export type BuilderAnswers = Record<string, BuilderAnswerValue>;

export type RenderedSection = {
  id: string;
  title: string;
  enabled: boolean;
  text: string;
};

export type RenderedDocument = {
  title: string;
  state: string;
  documentType: string;
  preparedFor: string;
  sections: RenderedSection[];
  disclaimer: string;
};
