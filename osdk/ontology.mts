import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAvailabilityRecord = defineObject({
  apiName: "AvailabilityRecord",
  displayName: "Availability Record",
  pluralDisplayName: "Availability Records",
  description: "Authoritative DNS availability check result for a domain name candidate, produced by the yadori availability cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fqdn: str(),
    isAvailable: bool(),
    checkedAt: ts(),
    registrarApiVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNameCandidate = defineObject({
  apiName: "NameCandidate",
  displayName: "Name Candidate",
  pluralDisplayName: "Name Candidates",
  description: "A proposed domain name under consideration for acquisition, evaluated for availability, homograph risk, and confusable FQDN detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fqdn: str(),
    tld: str(),
    isHomograph: bool(),
    isConfusableFqdn: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrarQuote = defineObject({
  apiName: "RegistrarQuote",
  displayName: "Registrar Quote",
  pluralDisplayName: "Registrar Quotes",
  description: "Price and terms quote returned by a registrar for a specific domain registration, including premium pricing and renewal costs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrarName: str(),
    registrationPrice: dbl(),
    annualRenewalPrice: dbl(),
    isPremium: bool(),
    quotedAt: ts(),
    quoteExpiry: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReservationIntent = defineObject({
  apiName: "ReservationIntent",
  displayName: "Reservation Intent",
  pluralDisplayName: "Reservation Intents",
  description: "Member-principal intent to acquire a domain name, gated by passkey approval and availability re-verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fqdn: str(),
    principalDid: str(),
    passkeyApproved: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZoneProvisionPlan = defineObject({
  apiName: "ZoneProvisionPlan",
  displayName: "Zone Provision Plan",
  pluralDisplayName: "Zone Provision Plans",
  description: "Plan for provisioning DNS records in a Cloudflare zone following successful domain registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneId: str(),
    recordCount: int(),
    provisionedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrationStatus = defineObject({
  apiName: "RegistrationStatus",
  displayName: "Registration Status",
  pluralDisplayName: "Registration Statuses",
  description: "Current lifecycle status of a domain registration, tracking transitions from intent through approval to active registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fqdn: str(),
    status: str(),
    autoRenewEnabled: bool(),
    registeredAt: ts(),
    expiresAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCandidateHasAvailability = defineLink({
  apiName: "candidateHasAvailability",
  one: {
    object: objNameCandidate,
    metadata: {
      apiName: "availabilityRecords",
      displayName: "availabilityRecords",
      pluralDisplayName: "availabilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvailabilityRecord,
    metadata: {
      apiName: "candidate",
      displayName: "candidate",
      pluralDisplayName: "candidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateQuotedBy = defineLink({
  apiName: "candidateQuotedBy",
  one: {
    object: objNameCandidate,
    metadata: {
      apiName: "registrarQuotes",
      displayName: "registrarQuotes",
      pluralDisplayName: "registrarQuotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrarQuote,
    metadata: {
      apiName: "candidate",
      displayName: "candidate",
      pluralDisplayName: "candidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateReservedBy = defineLink({
  apiName: "candidateReservedBy",
  one: {
    object: objNameCandidate,
    metadata: {
      apiName: "reservationIntents",
      displayName: "reservationIntents",
      pluralDisplayName: "reservationIntents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservationIntent,
    metadata: {
      apiName: "candidate",
      displayName: "candidate",
      pluralDisplayName: "candidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReservationYieldsStatus = defineLink({
  apiName: "reservationYieldsStatus",
  one: {
    object: objReservationIntent,
    metadata: {
      apiName: "registrationStatuses",
      displayName: "registrationStatuses",
      pluralDisplayName: "registrationStatuses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationStatus,
    metadata: {
      apiName: "reservationIntent",
      displayName: "reservationIntent",
      pluralDisplayName: "reservationIntent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatusTriggersProvision = defineLink({
  apiName: "statusTriggersProvision",
  one: {
    object: objRegistrationStatus,
    metadata: {
      apiName: "zoneProvisionPlans",
      displayName: "zoneProvisionPlans",
      pluralDisplayName: "zoneProvisionPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZoneProvisionPlan,
    metadata: {
      apiName: "registrationStatus",
      displayName: "registrationStatus",
      pluralDisplayName: "registrationStatus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yadoriDnsAcquisitionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yadoriDnsAcquisitionGovernedRecords",
      displayName: "yadoriDnsAcquisitionGovernedRecords",
      pluralDisplayName: "yadoriDnsAcquisitionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvailabilityRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yadoriDnsAcquisitionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yadoriDnsAcquisitionDomainItems",
      displayName: "yadoriDnsAcquisitionDomainItems",
      pluralDisplayName: "yadoriDnsAcquisitionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvailabilityRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCheckDomainAvailability = defineCreateObjectAction({
  objectType: objAvailabilityRecord,
  apiName: "check-domain-availability",
  displayName: "Check Domain Availability",
  description: "Perform an authoritative DNS availability check for a domain name candidate and produce an AvailabilityRecord with validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fqdn: reqStr(),
    isAvailable: reqBool(),
    checkedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitReservationIntent = defineCreateObjectAction({
  objectType: objReservationIntent,
  apiName: "submit-reservation-intent",
  displayName: "Submit Reservation Intent",
  description: "Submit a member-principal reservation intent for a domain candidate, requiring passkey approval before execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fqdn: reqStr(),
    principalDid: reqStr(),
    passkeyApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveReservationPasskey = defineCreateObjectAction({
  objectType: objReservationIntent,
  apiName: "approve-reservation-passkey",
  displayName: "Approve Reservation Passkey",
  description: "Approve the passkey gate for a reservation intent, transitioning it from VALIDATE_ONLY to VALIDATE_AND_EXECUTE mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fqdn: reqStr(),
    principalDid: reqStr(),
    passkeyApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionDnsZone = defineCreateObjectAction({
  objectType: objZoneProvisionPlan,
  apiName: "provision-dns-zone",
  displayName: "Provision DNS Zone",
  description: "Create a DNS zone provision plan and execute DNS record creation in the Cloudflare zone after successful registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneId: reqStr(),
    recordCount: reqInt(),
    provisionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableAutoRenewPolicy = defineCreateObjectAction({
  objectType: objRegistrationStatus,
  apiName: "enable-auto-renew-policy",
  displayName: "Enable Auto-Renew Policy",
  description: "Enable the auto-renewal policy for a registered domain, ensuring continuous ownership without manual renewal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fqdn: reqStr(),
    status: reqStr(),
    autoRenewEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
