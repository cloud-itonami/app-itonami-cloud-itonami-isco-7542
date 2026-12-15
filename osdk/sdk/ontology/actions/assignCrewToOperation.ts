import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentWindowEnd: {
      displayName: 'AssignmentWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assignmentWindowStart: {
      displayName: 'AssignmentWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewMemberId: {
      displayName: 'CrewMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOnDuty: {
      displayName: 'IsOnDuty';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    roleCode: {
      displayName: 'RoleCode';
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
   * Links a crew member to a blast operation record with a specific role and time window. Validates certification level against role requirements.
   */
  export interface Params {
    readonly assignmentWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assignmentWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly certificationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewMemberId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnDuty?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly roleCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a crew member to a blast operation record with a specific role and time window. Validates certification level against role requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a crew member to a blast operation record with a specific role and time window. Validates certification level against role requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assignmentWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} assignmentWindowStart
 * @param {ActionParam.PrimitiveType<"integer">} [certificationLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewMemberId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnDuty]
 * @param {ActionParam.PrimitiveType<"string">} roleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToOperation extends ActionDefinition<assignCrewToOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToOperation';
    description: 'Links a crew member to a blast operation record with a specific role and time window. Validates certification level against role requirements.';
    displayName: 'Assign Crew to Operation';
    modifiedEntities: {
      CrewAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToOperation.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-operation';

    signatures: assignCrewToOperation.Signatures;
  };
  apiName: 'assignCrewToOperation';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToOperation: assignCrewToOperation = {
  apiName: 'assignCrewToOperation',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-operation',
  osdkMetadata: $osdkMetadata,
};
