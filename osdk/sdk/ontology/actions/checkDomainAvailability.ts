import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkDomainAvailability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fqdn: {
      displayName: 'Fqdn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    homographCount: {
      displayName: 'HomographCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registrarCode: {
      displayName: 'RegistrarCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Perform an authoritative availability check for a given FQDN and create an AvailabilityRecord.
   */
  export interface Params {
    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fqdn: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly homographCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly registrarCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform an authoritative availability check for a given FQDN and create an AvailabilityRecord.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkDomainAvailability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkDomainAvailability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform an authoritative availability check for a given FQDN and create an AvailabilityRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fqdn
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [homographCount]
 * @param {ActionParam.PrimitiveType<"boolean">} isAvailable
 * @param {ActionParam.PrimitiveType<"string">} [registrarCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkDomainAvailability extends ActionDefinition<checkDomainAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkDomainAvailability';
    description: 'Perform an authoritative availability check for a given FQDN and create an AvailabilityRecord.';
    displayName: 'Check Domain Availability';
    modifiedEntities: {
      AvailabilityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: checkDomainAvailability.ParamsDefinition;
    rid: 'ri.action.check-domain-availability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-domain-availability';

    signatures: checkDomainAvailability.Signatures;
  };
  apiName: 'checkDomainAvailability';
  type: 'action';
  unsanitizedApiName: 'check-domain-availability';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkDomainAvailability: checkDomainAvailability = {
  apiName: 'checkDomainAvailability',
  type: 'action',
  unsanitizedApiName: 'check-domain-availability',
  osdkMetadata: $osdkMetadata,
};
