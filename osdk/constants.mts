export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7542" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-754-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.blastoperationschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7542" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-7542 Blast Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for blast-operation scheduling, logistics coordination, safety flagging, and equipment supply tracking for shotfirers and blasters (ISCO-08 7542), explicitly excluding explosives han" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/blast-operation-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BlastOperationRecord": "entityId",
  "CrewAssignment": "entityId",
  "SafetyConcernFlag": "entityId",
  "EquipmentSupplyOrder": "entityId",
  "BlastSiteProfile": "entityId",
  "GovernorPolicyRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-blast-operation": {
    "objectType": "BlastOperationRecord",
    "primaryKey": "entityId"
  },
  "assign-crew-to-operation": {
    "objectType": "CrewAssignment",
    "primaryKey": "entityId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "place-equipment-supply-order": {
    "objectType": "EquipmentSupplyOrder",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicyRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
