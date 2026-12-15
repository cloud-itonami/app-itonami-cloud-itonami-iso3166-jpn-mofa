import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mofa under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated operator seeking ODA tender-eligibility compliance navigation under MOFA's framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    countryCode: str(),
    registrationDate: ts(),
    priorFilingCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOdaTenderRecord = defineObject({
  apiName: "OdaTenderRecord",
  displayName: "ODA Tender Record",
  pluralDisplayName: "ODA Tender Records",
  description: "A specific ODA or JICA-funded tender opportunity tracked for eligibility screening.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    fundingAgency: str(),
    eligibilityDeadline: ts(),
    estimatedValueYen: dbl(),
    isEligible: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent ODA tender-compliance governor responsible for eligibility screening and governance oversight.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    certificationLevel: str(),
    activeTenderCount: int(),
    lastReviewDate: ts(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityScreening = defineObject({
  apiName: "EligibilityScreening",
  displayName: "Eligibility Screening",
  pluralDisplayName: "Eligibility Screenings",
  description: "A screening event evaluating an operator's eligibility for a specific ODA tender under MOFA rules.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    screeningDate: ts(),
    screeningResult: str(),
    riskScore: dbl(),
    documentCount: int(),
    isFinalized: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit-ledger record capturing compliance actions and governance decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    recordedAt: ts(),
    actorId: str(),
    referenceId: str(),
    isImmutable: bool(),
    screeningId: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMofaPolicyFramework = defineObject({
  apiName: "MofaPolicyFramework",
  displayName: "MOFA Policy Framework",
  pluralDisplayName: "MOFA Policy Frameworks",
  description: "A versioned MOFA ODA policy framework document governing eligibility rules and tender-compliance standards.",
  primaryKeyPropertyApiName: "frameworkId",
  titlePropertyApiName: "frameworkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    frameworkId: str(),
    frameworkVersion: str(),
    effectiveDate: ts(),
    ruleCount: int(),
    isCurrent: bool(),
    lastAmendmentDate: ts(),
    tenderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorTenderEligibility = defineLink({
  apiName: "operatorTenderEligibility",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "tenderRecords",
      displayName: "tenderRecords",
      pluralDisplayName: "tenderRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOdaTenderRecord,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorScreeningOversight = defineLink({
  apiName: "governorScreeningOversight",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityScreening,
    metadata: {
      apiName: "governingComplianceGovernor",
      displayName: "governingComplianceGovernor",
      pluralDisplayName: "governingComplianceGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkScreeningAuditTrail = defineLink({
  apiName: "screeningAuditTrail",
  one: {
    object: objEligibilityScreening,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceScreening",
      displayName: "sourceScreening",
      pluralDisplayName: "sourceScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "screeningId",
});

export const linkTenderPolicyGovernance = defineLink({
  apiName: "tenderPolicyGovernance",
  one: {
    object: objOdaTenderRecord,
    metadata: {
      apiName: "governingFrameworks",
      displayName: "governingFrameworks",
      pluralDisplayName: "governingFrameworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMofaPolicyFramework,
    metadata: {
      apiName: "tenderRecords",
      displayName: "tenderRecords",
      pluralDisplayName: "tenderRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkOperatorAuditTrail = defineLink({
  apiName: "operatorAuditTrail",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "associatedOperator",
      displayName: "associatedOperator",
      pluralDisplayName: "associatedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitEligibilityScreening = defineCreateObjectAction({
  objectType: objEligibilityScreening,
  apiName: "submit-eligibility-screening",
  displayName: "Submit Eligibility Screening",
  description: "Initiate a new eligibility screening for an operator against a specific ODA tender under the current MOFA policy framework.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    screeningDate: reqTs(),
    screeningResult: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeScreeningResult = defineCreateObjectAction({
  objectType: objEligibilityScreening,
  apiName: "finalize-screening-result",
  displayName: "Finalize Screening Result",
  description: "Finalize the eligibility screening outcome, locking the result and triggering audit-ledger recording.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    screeningDate: reqTs(),
    screeningResult: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Register a new operator entity for ODA tender-compliance navigation under the MOFA framework.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    countryCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "authorize-compliance-governor",
  displayName: "Authorize Compliance Governor",
  description: "Authorize a compliance governor to conduct eligibility screenings and issue governance determinations.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    certificationLevel: reqStr(),
    activeTenderCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Append an immutable audit-ledger entry capturing a compliance action or governance decision.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    recordedAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
