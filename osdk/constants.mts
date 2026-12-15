export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mofa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jpnmofaodatendercompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMofa" as const;
export const ONTOLOGY_DISPLAY_NAME = "MOFA ODA Tender-Eligibility Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Japan MOFA ODA/JICA tender-eligibility screening, compliance governance, and audit-ledger tracking for independent operators entering the international-development contract spa" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jpn-mofa-oda-tender-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "OdaTenderRecord": "tenderId",
  "ComplianceGovernor": "governorId",
  "EligibilityScreening": "screeningId",
  "AuditLedgerEntry": "ledgerEntryId",
  "MofaPolicyFramework": "frameworkId"
} as const;
export const ACTION_BINDINGS = {
  "submit-eligibility-screening": {
    "objectType": "EligibilityScreening",
    "primaryKey": "screeningId"
  },
  "finalize-screening-result": {
    "objectType": "EligibilityScreening",
    "primaryKey": "screeningId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "authorize-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
