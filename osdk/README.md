<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yadori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yadori-v1`
- **Display Name**: Yadori DNS Domain Acquisition
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yadoriDnsAcquisitionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yadoriDnsAcquisitionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AvailabilityRecord` (PK: `entityId`) — Authoritative DNS availability check result for a domain name candidate, produced by the yadori availability cell.
- `NameCandidate` (PK: `entityId`) — A proposed domain name under consideration for acquisition, evaluated for availability, homograph risk, and confusable FQDN detection.
- `RegistrarQuote` (PK: `entityId`) — Price and terms quote returned by a registrar for a specific domain registration, including premium pricing and renewal costs.
- `ReservationIntent` (PK: `entityId`) — Member-principal intent to acquire a domain name, gated by passkey approval and availability re-verification.
- `ZoneProvisionPlan` (PK: `entityId`) — Plan for provisioning DNS records in a Cloudflare zone following successful domain registration.
- `RegistrationStatus` (PK: `entityId`) — Current lifecycle status of a domain registration, tracking transitions from intent through approval to active registration.
