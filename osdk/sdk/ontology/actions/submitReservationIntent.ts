import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitReservationIntent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passkeyApproved: {
      displayName: 'PasskeyApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetFqdn: {
      displayName: 'TargetFqdn';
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
   * Create a new reservation intent for a domain name pending passkey approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passkeyApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetFqdn: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new reservation intent for a domain name pending passkey approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitReservationIntent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitReservationIntent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new reservation intent for a domain name pending passkey approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [passkeyApproved]
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"string">} targetFqdn
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitReservationIntent extends ActionDefinition<submitReservationIntent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitReservationIntent';
    description: 'Create a new reservation intent for a domain name pending passkey approval.';
    displayName: 'Submit Reservation Intent';
    modifiedEntities: {
      ReservationIntent: {
        created: true;
        modified: false;
      };
    };
    parameters: submitReservationIntent.ParamsDefinition;
    rid: 'ri.action.submit-reservation-intent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-reservation-intent';

    signatures: submitReservationIntent.Signatures;
  };
  apiName: 'submitReservationIntent';
  type: 'action';
  unsanitizedApiName: 'submit-reservation-intent';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitReservationIntent: submitReservationIntent = {
  apiName: 'submitReservationIntent',
  type: 'action',
  unsanitizedApiName: 'submit-reservation-intent',
  osdkMetadata: $osdkMetadata,
};
