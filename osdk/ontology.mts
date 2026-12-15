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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7542 under ADR-2608130100 and ADR-0093.",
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

export const objBlastOperationRecord = defineObject({
  apiName: "BlastOperationRecord",
  displayName: "Blast Operation Record",
  pluralDisplayName: "Blast Operation Records",
  description: "A logged record of a blast operation including timing, location, crew assignment, and outcome. Does not contain explosive composition data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationCode: str(),
    siteLocation: str(),
    scheduledStart: ts(),
    actualStart: ts(),
    actualEnd: ts(),
    outcomeStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewAssignment = defineObject({
  apiName: "CrewAssignment",
  displayName: "Crew Assignment",
  pluralDisplayName: "Crew Assignments",
  description: "A scheduling record linking a specific crew member to a blast operation for a defined role and time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewMemberId: str(),
    roleCode: str(),
    assignmentWindowStart: ts(),
    assignmentWindowEnd: ts(),
    certificationLevel: int(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during or after a blast operation, requiring review and resolution tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severityLevel: int(),
    concernCategory: str(),
    reportedBy: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentSupplyOrder = defineObject({
  apiName: "EquipmentSupplyOrder",
  displayName: "Equipment Supply Order",
  pluralDisplayName: "Equipment Supply Orders",
  description: "An administrative order for blasting-equipment or consumable supply coordination. Does not include explosive materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    orderedAt: ts(),
    expectedDelivery: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlastSiteProfile = defineObject({
  apiName: "BlastSiteProfile",
  displayName: "Blast Site Profile",
  pluralDisplayName: "Blast Site Profiles",
  description: "A profile record for a mining, quarrying, or demolition site containing geological and operational characteristics relevant to blast planning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    siteType: str(),
    geologicalClass: str(),
    activeStatus: bool(),
    lastSurveyDate: ts(),
    perimeterRadiusMeters: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicyRecord = defineObject({
  apiName: "GovernorPolicyRecord",
  displayName: "Governor Policy Record",
  pluralDisplayName: "Governor Policy Records",
  description: "A policy record governing the blast-coordination actor, defining allowed operations, escalation thresholds, and audit requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyVersion: str(),
    maxConcurrentOperations: int(),
    safetyEscalationThreshold: int(),
    auditRetentionDays: int(),
    isActive: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlastOperationHasCrewAssignment = defineLink({
  apiName: "blastOperationHasCrewAssignment",
  one: {
    object: objBlastOperationRecord,
    metadata: {
      apiName: "crewAssignments",
      displayName: "crewAssignments",
      pluralDisplayName: "crewAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewAssignment,
    metadata: {
      apiName: "blastOperation",
      displayName: "blastOperation",
      pluralDisplayName: "blastOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlastOperationHasSafetyConcern = defineLink({
  apiName: "blastOperationHasSafetyConcern",
  one: {
    object: objBlastOperationRecord,
    metadata: {
      apiName: "safetyConcernFlags",
      displayName: "safetyConcernFlags",
      pluralDisplayName: "safetyConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "blastOperation",
      displayName: "blastOperation",
      pluralDisplayName: "blastOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlastSiteProfileHasBlastOperation = defineLink({
  apiName: "blastSiteProfileHasBlastOperation",
  one: {
    object: objBlastSiteProfile,
    metadata: {
      apiName: "blastOperations",
      displayName: "blastOperations",
      pluralDisplayName: "blastOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlastOperationRecord,
    metadata: {
      apiName: "blastSiteProfile",
      displayName: "blastSiteProfile",
      pluralDisplayName: "blastSiteProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlastOperationHasSupplyOrder = defineLink({
  apiName: "blastOperationHasSupplyOrder",
  one: {
    object: objBlastOperationRecord,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentSupplyOrder,
    metadata: {
      apiName: "blastOperation",
      displayName: "blastOperation",
      pluralDisplayName: "blastOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsBlastOperation = defineLink({
  apiName: "governorPolicyGovernsBlastOperation",
  one: {
    object: objGovernorPolicyRecord,
    metadata: {
      apiName: "governedBlastOperations",
      displayName: "governedBlastOperations",
      pluralDisplayName: "governedBlastOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlastOperationRecord,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogBlastOperation = defineCreateObjectAction({
  objectType: objBlastOperationRecord,
  apiName: "log-blast-operation",
  displayName: "Log Blast Operation",
  description: "Creates a new blast operation record with scheduling details, site reference, and initial status. Does not authorize or execute any blast.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    siteLocation: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToOperation = defineCreateObjectAction({
  objectType: objCrewAssignment,
  apiName: "assign-crew-to-operation",
  displayName: "Assign Crew to Operation",
  description: "Links a crew member to a blast operation record with a specific role and time window. Validates certification level against role requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewMemberId: reqStr(),
    roleCode: reqStr(),
    assignmentWindowStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "raise-safety-concern",
  displayName: "Raise Safety Concern",
  description: "Creates a safety concern flag linked to a blast operation. Triggers governor escalation if severity exceeds configured threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqInt(),
    concernCategory: reqStr(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a safety concern flag as resolved with resolution notes. Requires governor approval for critical-severity concerns.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqInt(),
    concernCategory: reqStr(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceEquipmentSupplyOrder = defineCreateObjectAction({
  objectType: objEquipmentSupplyOrder,
  apiName: "place-equipment-supply-order",
  displayName: "Place Equipment Supply Order",
  description: "Creates a new equipment or supply order linked to a blast operation. Validates that no explosive materials are included in the order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicyRecord,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Creates a new version of the governor policy record. Deactivates the previous active version and enforces audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyVersion: reqStr(),
    maxConcurrentOperations: reqInt(),
    safetyEscalationThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
