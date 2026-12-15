export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yadori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yadori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yadoridnsacquisition" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYadori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yadori DNS Domain Acquisition" as const;
export const ONTOLOGY_SUMMARY = "Ontology for DNS domain availability checking, registrar quoting, reservation, registration, and DNS record provisioning within the Yadori Tier-B actor system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yadori-dns-acquisition-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AvailabilityRecord": "entityId",
  "NameCandidate": "entityId",
  "RegistrarQuote": "entityId",
  "ReservationIntent": "entityId",
  "ZoneProvisionPlan": "entityId",
  "RegistrationStatus": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "check-domain-availability": {
    "objectType": "AvailabilityRecord",
    "primaryKey": "entityId"
  },
  "submit-reservation-intent": {
    "objectType": "ReservationIntent",
    "primaryKey": "entityId"
  },
  "approve-reservation-passkey": {
    "objectType": "ReservationIntent",
    "primaryKey": "entityId"
  },
  "provision-dns-zone": {
    "objectType": "ZoneProvisionPlan",
    "primaryKey": "entityId"
  },
  "enable-auto-renew-policy": {
    "objectType": "RegistrationStatus",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
