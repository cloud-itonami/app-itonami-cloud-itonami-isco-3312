export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loanunderwritingisco3312" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Loan Origination & Underwriting Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent loan origination and underwriting practice governed by a governor-gated actor pipeline, covering loan files, income documentation, underwriting decisions, and audit records" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/loan-underwriting-isco-3312-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LoanFile": "entityId",
  "IncomeDocument": "entityId",
  "UnderwritingDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "BorrowerIdentity": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-loan-file": {
    "objectType": "LoanFile",
    "primaryKey": "entityId"
  },
  "verify-income-document": {
    "objectType": "IncomeDocument",
    "primaryKey": "entityId"
  },
  "render-underwriting-decision": {
    "objectType": "UnderwritingDecision",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "UnderwritingDecision",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
