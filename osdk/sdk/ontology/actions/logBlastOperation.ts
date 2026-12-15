import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logBlastOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualEnd: {
      displayName: 'ActualEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    actualStart: {
      displayName: 'ActualStart';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationCode: {
      displayName: 'OperationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outcomeStatus: {
      displayName: 'OutcomeStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siteLocation: {
      displayName: 'SiteLocation';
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
   * Creates a new blast operation record with scheduling details, site reference, and initial status. Does not authorize or execute any blast.
   */
  export interface Params {
    readonly actualEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly actualStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationCode: ActionParam.PrimitiveType<'string'>;

    readonly outcomeStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly siteLocation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new blast operation record with scheduling details, site reference, and initial status. Does not authorize or execute any blast.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logBlastOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logBlastOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new blast operation record with scheduling details, site reference, and initial status. Does not authorize or execute any blast.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationCode
 * @param {ActionParam.PrimitiveType<"string">} [outcomeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} siteLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logBlastOperation extends ActionDefinition<logBlastOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logBlastOperation';
    description: 'Creates a new blast operation record with scheduling details, site reference, and initial status. Does not authorize or execute any blast.';
    displayName: 'Log Blast Operation';
    modifiedEntities: {
      BlastOperationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logBlastOperation.ParamsDefinition;
    rid: 'ri.action.log-blast-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-blast-operation';

    signatures: logBlastOperation.Signatures;
  };
  apiName: 'logBlastOperation';
  type: 'action';
  unsanitizedApiName: 'log-blast-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logBlastOperation: logBlastOperation = {
  apiName: 'logBlastOperation',
  type: 'action',
  unsanitizedApiName: 'log-blast-operation',
  osdkMetadata: $osdkMetadata,
};
