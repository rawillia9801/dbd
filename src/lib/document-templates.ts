import type { DocumentTemplate, DocumentTypeKey, StateOverlay, TemplateSection } from "@/lib/document-model";

function commonPartySection(order = 10): TemplateSection {
  return {
    id: "parties",
    title: "Parties and Dog Identification",
    description: "Identifies the breeder, buyer, puppy or dog, and signing context.",
    order,
    required: true,
    baseText:
      "This agreement is entered into by the breeder identified in the signature block and the buyer identified in the document answers. The dog or puppy covered by this agreement will be described by registered name, call name, breed, sex, color, date of birth, microchip if available, litter reference, and registration status.",
    clauseBlocks: [
      {
        id: "buyer_name",
        title: "Buyer name",
        prompt: "Who is the buyer or purchasing household?",
        inputType: "text",
        required: true,
        placeholder: "Buyer full legal name",
      },
      {
        id: "dog_description",
        title: "Dog description",
        prompt: "How should the puppy or dog be identified in the agreement?",
        inputType: "textarea",
        required: true,
        placeholder: "Breed, sex, color, birth date, litter, microchip, registry details",
      },
    ],
  };
}

const paymentSection: TemplateSection = {
  id: "payment",
  title: "Purchase Price and Payment Terms",
  description: "Sets price, deposits, balance timing, late payment rules, and default remedies.",
  order: 20,
  required: true,
  baseText:
    "Buyer agrees to pay the purchase price and any approved fees according to the payment schedule selected by the breeder. Funds are not considered received until cleared.",
  clauseBlocks: [
    {
      id: "purchase_price",
      title: "Purchase price",
      prompt: "What purchase price or fee should appear in the document?",
      inputType: "currency",
      required: true,
      defaultValue: "2500",
    },
    {
      id: "deposit_policy",
      title: "Deposit policy",
      prompt: "How should the agreement handle deposits?",
      inputType: "single",
      required: true,
      options: [
        {
          id: "non_refundable_service",
          label: "Non-refundable reservation fee",
          description: "Frames the deposit as consideration for holding placement priority and administrative time.",
          clauseText:
            "The deposit is a non-refundable reservation fee that compensates Breeder for holding placement priority, administrative review, planning time, and turning away other qualified homes.",
        },
        {
          id: "transferable_once",
          label: "Transferable one time",
          description: "Allows the buyer to move the deposit to one future litter if breeder approves.",
          clauseText:
            "If Buyer is not matched with a suitable puppy from the anticipated litter, Breeder may allow the deposit to transfer one time to a future litter, subject to availability and written confirmation.",
        },
        {
          id: "conditional_refund",
          label: "Conditional refund",
          description: "Allows refund only if breeder cannot offer a suitable puppy.",
          clauseText:
            "The deposit is refundable only if Breeder is unable to offer Buyer a suitable puppy within the agreed placement window and Buyer elects not to transfer to a future litter.",
          plan: "professional",
        },
      ],
    },
    {
      id: "payment_default",
      title: "Payment default",
      prompt: "What happens if payment is late or incomplete?",
      inputType: "single",
      required: true,
      options: [
        {
          id: "release_after_72_hours",
          label: "Release after 72 hours",
          description: "Breeder may release the puppy to another home after written notice.",
          clauseText:
            "If Buyer does not pay any required balance within 72 hours after written notice, Breeder may cancel placement, retain allowed fees, and make the puppy available to another approved home.",
        },
        {
          id: "late_fee",
          label: "Late fee plus hold",
          description: "Adds a daily boarding or late fee while preserving breeder control.",
          clauseText:
            "Late balances may result in a daily care, boarding, or administrative fee. Breeder is not required to release the puppy until all cleared funds and approved fees have been paid.",
        },
      ],
    },
  ],
};

const healthSection: TemplateSection = {
  id: "health",
  title: "Health Guarantee and Veterinary Review",
  description: "Defines the buyer exam window, remedies, exclusions, and care responsibilities.",
  order: 30,
  required: true,
  baseText:
    "Breeder represents that the puppy is believed to be in good health at transfer based on reasonable breeder observation and available veterinary care. Buyer is responsible for timely veterinary review and ongoing care.",
  clauseBlocks: [
    {
      id: "vet_exam_window",
      title: "Veterinary exam window",
      prompt: "How many days will the buyer have for an initial veterinary exam?",
      inputType: "number",
      required: true,
      defaultValue: 3,
      helperText: "Many breeders use 2 to 5 days. State rules and your veterinarian may affect this.",
    },
    {
      id: "health_remedy",
      title: "Health remedy",
      prompt: "Which remedy structure should be included for qualifying health claims?",
      inputType: "single",
      required: true,
      options: [
        {
          id: "replacement",
          label: "Replacement puppy",
          description: "Provides a replacement from a future comparable litter when eligibility is met.",
          clauseText:
            "For an eligible covered condition confirmed by required veterinary documentation, Breeder's remedy may be a replacement puppy from a future comparable litter, subject to availability.",
        },
        {
          id: "refund_up_to_purchase",
          label: "Refund up to purchase price",
          description: "Caps monetary remedy at the purchase price paid to breeder.",
          clauseText:
            "For an eligible covered condition confirmed by required veterinary documentation, any monetary remedy will not exceed the purchase price paid to Breeder, excluding transport, supplies, training, boarding, veterinary, and third-party costs.",
          plan: "professional",
        },
        {
          id: "breeder_discretion",
          label: "Breeder discretion",
          description: "Allows breeder to choose replacement, credit, or limited refund.",
          clauseText:
            "For an eligible covered condition, Breeder may determine an appropriate remedy in good faith, which may include a replacement puppy, credit, or limited refund depending on the facts and documentation.",
          plan: "elite",
        },
      ],
    },
    {
      id: "care_exclusions",
      title: "Care exclusions",
      prompt: "Which exclusions should be emphasized?",
      inputType: "multi",
      required: false,
      options: [
        {
          id: "injury_after_transfer",
          label: "Injury after transfer",
          description: "Excludes injuries, accidents, and environmental causes after buyer possession.",
          clauseText:
            "This guarantee does not cover injury, accident, neglect, toxin exposure, improper exercise, environmental illness, or conditions arising after transfer that are outside Breeder's control.",
        },
        {
          id: "cosmetic_or_minor",
          label: "Cosmetic or minor conditions",
          description: "Excludes minor, cosmetic, or breed-common findings.",
          clauseText:
            "This guarantee does not cover minor, cosmetic, transient, or breed-common findings that do not materially affect the dog's quality of life as a companion.",
        },
        {
          id: "failure_to_follow_care",
          label: "Failure to follow care plan",
          description: "Requires buyer to follow vaccination, nutrition, and veterinary instructions.",
          clauseText:
            "Coverage may be void if Buyer fails to follow Breeder's written care instructions, veterinary guidance, vaccination schedule, parasite prevention, nutrition plan, or safe exercise recommendations.",
        },
      ],
    },
  ],
};

const transferSection: TemplateSection = {
  id: "transfer",
  title: "Transfer, Pickup, and Transportation",
  description: "Controls possession timing, transport risk, pickup windows, and handoff requirements.",
  order: 40,
  required: false,
  baseText:
    "Transfer occurs only after Breeder confirms cleared funds, signed documents, and pickup or delivery arrangements. Buyer is responsible for safe transport after possession unless otherwise agreed in writing.",
  clauseBlocks: [
    {
      id: "pickup_timing",
      title: "Pickup timing",
      prompt: "How strict should pickup timing be?",
      inputType: "single",
      required: false,
      options: [
        {
          id: "pickup_window",
          label: "Required pickup window",
          description: "Buyer must pick up within a defined window or pay boarding.",
          clauseText:
            "Buyer must pick up the puppy within the pickup window confirmed by Breeder. Late pickup may result in daily boarding, care, or administrative fees.",
        },
        {
          id: "breeder_scheduled",
          label: "Breeder-scheduled handoff",
          description: "Breeder controls the final date, time, and place.",
          clauseText:
            "The final transfer date, time, and location will be scheduled by Breeder based on the puppy's readiness, veterinary care, litter management, weather, and safe travel conditions.",
        },
      ],
    },
    {
      id: "transport_liability",
      title: "Transportation liability",
      prompt: "Do you want transportation liability language?",
      inputType: "single",
      required: false,
      options: [
        {
          id: "buyer_risk_after_handoff",
          label: "Buyer risk after handoff",
          description: "Risk transfers once the puppy is released to buyer or buyer's transporter.",
          clauseText:
            "Risk of loss, delay, injury, or expense transfers to Buyer once the puppy is released to Buyer, Buyer's agent, flight nanny, ground transporter, or carrier arranged or approved by Buyer.",
        },
        {
          id: "breeder_arranged_transport",
          label: "Breeder-arranged transport coordination",
          description: "Clarifies that breeder coordination is not a carrier warranty.",
          clauseText:
            "If Breeder helps coordinate transportation, Breeder is not a common carrier and does not guarantee third-party transporter performance, route timing, weather interruptions, or carrier decisions.",
          plan: "professional",
        },
      ],
    },
  ],
};

const ownershipSection: TemplateSection = {
  id: "ownership",
  title: "Ownership Restrictions and Return Rights",
  description: "Defines resale limits, breeder consent, first right of refusal, and rehoming obligations.",
  order: 50,
  required: false,
  baseText:
    "Buyer agrees to maintain the dog in a safe, lawful, and humane home and to comply with breeder placement restrictions selected in this agreement.",
  clauseBlocks: [
    {
      id: "transfer_restriction",
      title: "Transfer restriction",
      prompt: "Do you want to restrict resale or transfer without breeder consent?",
      inputType: "single",
      required: false,
      options: [
        {
          id: "written_consent_required",
          label: "Written consent required",
          description: "Buyer cannot sell, transfer, surrender, or rehome without breeder approval.",
          clauseText:
            "Buyer may not sell, transfer, surrender, lease, broker, raffle, auction, or rehome the dog without Breeder's prior written consent.",
        },
        {
          id: "first_right_refusal",
          label: "First right of refusal",
          description: "Breeder has the first opportunity to take the dog back or approve a new home.",
          clauseText:
            "If Buyer cannot keep the dog, Buyer must notify Breeder first and give Breeder a reasonable first right to reclaim the dog or approve any proposed new placement.",
        },
      ],
    },
    {
      id: "custom_policy",
      title: "Custom breeder policy",
      prompt: "Add any kennel-specific policy language you want inserted into this section.",
      inputType: "textarea",
      required: false,
      placeholder: "Optional custom policy language",
    },
  ],
};

const signatureSection: TemplateSection = {
  id: "signatures",
  title: "Signatures and Acknowledgment",
  description: "Signature blocks and final buyer acknowledgment.",
  order: 90,
  required: true,
  baseText:
    "By signing, the parties acknowledge that they have read the agreement, had the opportunity to ask questions, and intend to be bound by the selected terms. Electronic signatures and counterparts may be accepted where permitted.",
  clauseBlocks: [
    {
      id: "signature_note",
      title: "Signature note",
      prompt: "Do you want to include a special signing instruction?",
      inputType: "textarea",
      required: false,
      placeholder: "Optional signing instructions or witness/notary note",
    },
  ],
};

function cloneSections(...sections: TemplateSection[]) {
  return sections.map((section) => ({
    ...section,
    clauseBlocks: section.clauseBlocks.map((block) => ({
      ...block,
      options: block.options ? block.options.map((option) => ({ ...option })) : undefined,
    })),
  }));
}

const standardTemplates: DocumentTemplate[] = [
  {
    key: "puppy_purchase",
    name: "Puppy Purchase Agreement",
    category: "Sales",
    description: "A full breeder-to-buyer placement agreement with payment, health, pickup, and return language.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), paymentSection, healthSection, transferSection, ownershipSection, signatureSection),
  },
  {
    key: "deposit",
    name: "Deposit Agreement",
    category: "Sales",
    description: "Reservation and waitlist deposit terms for upcoming or planned litters.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), paymentSection, signatureSection),
  },
  {
    key: "health_guarantee",
    name: "Health Guarantee",
    category: "Health",
    description: "A focused guarantee for initial veterinary review, genetic defects, care exclusions, and remedies.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), healthSection, signatureSection),
  },
  {
    key: "payment_plan",
    name: "Payment Plan Agreement",
    category: "Payments",
    description: "Installment structure, default language, possession timing, and late-payment consequences.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), paymentSection, transferSection, signatureSection),
  },
  {
    key: "limited_registration",
    name: "Limited Registration Agreement",
    category: "Registration",
    description: "Limited registry placement with breeding restrictions and proof-of-alteration support.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), ownershipSection, signatureSection),
  },
  {
    key: "full_breeding_rights",
    name: "Full Breeding Rights Agreement",
    category: "Registration",
    description: "Premium breeding prospect terms with rights, restrictions, care obligations, and approvals.",
    starterEligible: false,
    sections: cloneSections(commonPartySection(), paymentSection, healthSection, ownershipSection, signatureSection),
  },
  {
    key: "spay_neuter",
    name: "Spay / Neuter Agreement",
    category: "Health",
    description: "Alteration deadlines, evidence requirements, deposits, and non-compliance remedies.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), ownershipSection, signatureSection),
  },
  {
    key: "return_rehoming",
    name: "Return / Rehoming Agreement",
    category: "Ownership",
    description: "Return, reclaim, transfer consent, and rehoming obligations.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), ownershipSection, transferSection, signatureSection),
  },
  {
    key: "stud_service",
    name: "Stud Service Agreement",
    category: "Breeding",
    description: "Stud fee, collection, repeat breeding, health testing, and litter reporting structure.",
    starterEligible: false,
    sections: cloneSections(commonPartySection(), paymentSection, healthSection, signatureSection),
  },
  {
    key: "co_ownership",
    name: "Co-Ownership Agreement",
    category: "Ownership",
    description: "Shared ownership, expense allocation, decisions, breeding/show obligations, and exit terms.",
    starterEligible: false,
    sections: cloneSections(commonPartySection(), paymentSection, ownershipSection, signatureSection),
  },
  {
    key: "transportation_delivery",
    name: "Transportation / Delivery Agreement",
    category: "Delivery",
    description: "Transportation coordination, risk transfer, delivery fees, and pickup or carrier requirements.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), transferSection, signatureSection),
  },
  {
    key: "waitlist",
    name: "Waitlist Agreement",
    category: "Sales",
    description: "Application approval, placement priority, preferences, deposit handling, and litter timing.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), paymentSection, signatureSection),
  },
  {
    key: "kennel_policy",
    name: "General Kennel Policy Acknowledgment",
    category: "Operations",
    description: "A reusable policy acknowledgment for kennel standards, communication, visits, and buyer conduct.",
    starterEligible: true,
    sections: cloneSections(commonPartySection(), ownershipSection, transferSection, signatureSection),
  },
];

export const templatesByType = standardTemplates.reduce(
  (acc, template) => {
    acc[template.key] = template;
    return acc;
  },
  {} as Record<DocumentTypeKey, DocumentTemplate>,
);

export const stateOverlays: StateOverlay[] = [
  {
    state: "Virginia",
    title: "Virginia Companion Animal Placement Notice",
    notice:
      "Virginia breeders should align written placement terms with any applicable state and local companion animal, consumer, kennel, and animal welfare requirements.",
    clauses: [
      {
        sectionId: "health",
        text:
          "State-aware note: Breeder and Buyer should retain veterinary records, transfer records, and written notices in a manner consistent with applicable Virginia companion animal and kennel obligations.",
      },
    ],
  },
  {
    state: "Tennessee",
    title: "Tennessee Breeder Records Notice",
    notice:
      "Tennessee documents should be reviewed against applicable local kennel, animal care, and sales requirements before final use.",
    clauses: [
      {
        sectionId: "transfer",
        text:
          "State-aware note: Pickup, delivery, and transportation records should identify the receiving party, handoff date, and any third-party transporter details used for the transfer.",
      },
    ],
  },
  {
    state: "California",
    title: "California Buyer Review Notice",
    notice:
      "California placements may involve specific companion animal sale and disclosure requirements. Local counsel review is recommended before finalizing customer-facing terms.",
    clauses: [
      {
        sectionId: "health",
        text:
          "State-aware note: Include clear veterinary disclosure practices and keep copies of health records, buyer notices, and post-transfer communications with the document file.",
      },
    ],
  },
  {
    state: "Florida",
    title: "Florida Health Certificate Notice",
    notice:
      "Florida placements may require specific health certificate and consumer notice practices for dogs sold or transferred in the state.",
    clauses: [
      {
        sectionId: "health",
        text:
          "State-aware note: Attach or reference any required health certificate, vaccination record, parasite treatment record, and buyer acknowledgment applicable to the transfer.",
      },
    ],
  },
  {
    state: "Texas",
    title: "Texas Kennel Operations Notice",
    notice:
      "Texas breeders should account for applicable breeder licensing, animal care, local ordinance, and sales documentation obligations.",
    clauses: [
      {
        sectionId: "ownership",
        text:
          "State-aware note: Buyer care obligations should be written plainly and paired with the breeder's current care sheet, vaccination schedule, and return policy.",
      },
    ],
  },
];

export function getTemplate(type: DocumentTypeKey) {
  return templatesByType[type] ?? templatesByType.puppy_purchase;
}

export function getStateOverlay(state: string, documentType?: DocumentTypeKey) {
  return (
    stateOverlays.find((overlay) => overlay.state === state && overlay.documentType === documentType) ??
    stateOverlays.find((overlay) => overlay.state === state)
  );
}
