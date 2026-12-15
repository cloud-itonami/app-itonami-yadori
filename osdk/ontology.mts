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
  description: "Common governed interface for cloud-itonami/app-itonami-yadori under ADR-2608130100 and ADR-0093.",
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

export const objAvailabilityRecord = defineObject({
  apiName: "AvailabilityRecord",
  displayName: "Availability Record",
  pluralDisplayName: "Availability Records",
  description: "Authoritative DNS availability check result for a domain name at a given point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fqdn: str(),
    isAvailable: bool(),
    checkedAt: ts(),
    registrarCode: str(),
    homographCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNameCandidate = defineObject({
  apiName: "NameCandidate",
  displayName: "Name Candidate",
  pluralDisplayName: "Name Candidates",
  description: "A suggested domain name derived from member-principal identity or social context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suggestedFqdn: str(),
    generationSource: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrarQuote = defineObject({
  apiName: "RegistrarQuote",
  displayName: "Registrar Quote",
  pluralDisplayName: "Registrar Quotes",
  description: "Price and terms quote from a registrar for a specific domain registration or renewal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrarCode: str(),
    registrationPrice: dbl(),
    renewalPrice: dbl(),
    quotedAt: ts(),
    isPremium: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReservationIntent = defineObject({
  apiName: "ReservationIntent",
  displayName: "Reservation Intent",
  pluralDisplayName: "Reservation Intents",
  description: "Member-principal intent to reserve a domain name pending passkey approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetFqdn: str(),
    state: str(),
    submittedAt: ts(),
    passkeyApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZoneProvisionPlan = defineObject({
  apiName: "ZoneProvisionPlan",
  displayName: "Zone Provision Plan",
  pluralDisplayName: "Zone Provision Plans",
  description: "DNS record provisioning plan for a registered domain zone.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneFqdn: str(),
    recordCount: int(),
    provisionedAt: ts(),
    isLive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrationStatus = defineObject({
  apiName: "RegistrationStatus",
  displayName: "Registration Status",
  pluralDisplayName: "Registration Statuses",
  description: "Current registration status of an acquired domain with its registrar.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registeredFqdn: str(),
    status: str(),
    expiresAt: ts(),
    autoRenewEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCandidateCheckedBy = defineLink({
  apiName: "candidateCheckedBy",
  one: {
    object: objNameCandidate,
    metadata: {
      apiName: "checkedRecords",
      displayName: "checkedRecords",
      pluralDisplayName: "checkedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvailabilityRecord,
    metadata: {
      apiName: "sourceCandidate",
      displayName: "sourceCandidate",
      pluralDisplayName: "sourceCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntentQuotedBy = defineLink({
  apiName: "intentQuotedBy",
  one: {
    object: objReservationIntent,
    metadata: {
      apiName: "quoteRecords",
      displayName: "quoteRecords",
      pluralDisplayName: "quoteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrarQuote,
    metadata: {
      apiName: "sourceIntent",
      displayName: "sourceIntent",
      pluralDisplayName: "sourceIntent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntentResolvedTo = defineLink({
  apiName: "intentResolvedTo",
  one: {
    object: objReservationIntent,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationStatus,
    metadata: {
      apiName: "sourceIntent",
      displayName: "sourceIntent",
      pluralDisplayName: "sourceIntent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationZonedBy = defineLink({
  apiName: "registrationZonedBy",
  one: {
    object: objRegistrationStatus,
    metadata: {
      apiName: "zonePlans",
      displayName: "zonePlans",
      pluralDisplayName: "zonePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZoneProvisionPlan,
    metadata: {
      apiName: "sourceRegistration",
      displayName: "sourceRegistration",
      pluralDisplayName: "sourceRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAvailabilityQuotedBy = defineLink({
  apiName: "availabilityQuotedBy",
  one: {
    object: objAvailabilityRecord,
    metadata: {
      apiName: "quoteRecords",
      displayName: "quoteRecords",
      pluralDisplayName: "quoteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrarQuote,
    metadata: {
      apiName: "sourceAvailability",
      displayName: "sourceAvailability",
      pluralDisplayName: "sourceAvailability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCheckDomainAvailability = defineCreateObjectAction({
  objectType: objAvailabilityRecord,
  apiName: "check-domain-availability",
  displayName: "Check Domain Availability",
  description: "Perform an authoritative availability check for a given FQDN and create an AvailabilityRecord.",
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
  description: "Create a new reservation intent for a domain name pending passkey approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetFqdn: reqStr(),
    state: reqStr(),
    submittedAt: reqTs(),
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
  description: "Mark a reservation intent as passkey-approved, enabling the registration workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetFqdn: reqStr(),
    state: reqStr(),
    submittedAt: reqTs(),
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
  description: "Create a DNS zone provision plan and apply records via the Cloudflare adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneFqdn: reqStr(),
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
  description: "Activate the auto-renew policy for a registered domain, refusing if the registrar API does not support it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registeredFqdn: reqStr(),
    status: reqStr(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
