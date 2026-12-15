import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enableAutoRenewPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoRenewEnabled: {
      displayName: 'AutoRenewEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredFqdn: {
      displayName: 'RegisteredFqdn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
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
   * Activate the auto-renew policy for a registered domain, refusing if the registrar API does not support it.
   */
  export interface Params {
    readonly autoRenewEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registeredFqdn: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate the auto-renew policy for a registered domain, refusing if the registrar API does not support it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enableAutoRenewPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enableAutoRenewPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate the auto-renew policy for a registered domain, refusing if the registrar API does not support it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [autoRenewEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} registeredFqdn
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enableAutoRenewPolicy extends ActionDefinition<enableAutoRenewPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableAutoRenewPolicy';
    description: 'Activate the auto-renew policy for a registered domain, refusing if the registrar API does not support it.';
    displayName: 'Enable Auto-Renew Policy';
    modifiedEntities: {
      RegistrationStatus: {
        created: true;
        modified: false;
      };
    };
    parameters: enableAutoRenewPolicy.ParamsDefinition;
    rid: 'ri.action.enable-auto-renew-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enable-auto-renew-policy';

    signatures: enableAutoRenewPolicy.Signatures;
  };
  apiName: 'enableAutoRenewPolicy';
  type: 'action';
  unsanitizedApiName: 'enable-auto-renew-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const enableAutoRenewPolicy: enableAutoRenewPolicy = {
  apiName: 'enableAutoRenewPolicy',
  type: 'action',
  unsanitizedApiName: 'enable-auto-renew-policy',
  osdkMetadata: $osdkMetadata,
};
