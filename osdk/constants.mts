export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yadori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yadori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yadoridnsacquisition" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYadori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yadori DNS Domain Acquisition" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Tier-B domain availability checking, member-principal reservation, registrar quoting, and DNS zone provisioning within the Cloud Itonami platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yadoriDnsAcquisitionToRepositoryAnchor",
    "fromObject": "AvailabilityRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yadoriDnsAcquisitionToCanonicalParent",
    "fromObject": "AvailabilityRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
