import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRobotStationMaintenance {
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    locationLabel: {
      displayName: 'LocationLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stationId: {
      displayName: 'StationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionId: {
      displayName: 'TransactionId';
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
    uptimePercent: {
      displayName: 'UptimePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flags a robot station for maintenance, updating the last maintenance timestamp and operational status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastMaintenanceAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly locationLabel: ActionParam.PrimitiveType<'string'>;

    readonly stationId: ActionParam.PrimitiveType<'string'>;

    readonly transactionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a robot station for maintenance, updating the last maintenance timestamp and operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRobotStationMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRobotStationMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a robot station for maintenance, updating the last maintenance timestamp and operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceAt
 * @param {ActionParam.PrimitiveType<"string">} locationLabel
 * @param {ActionParam.PrimitiveType<"string">} stationId
 * @param {ActionParam.PrimitiveType<"string">} [transactionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} [uptimePercent]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRobotStationMaintenance extends ActionDefinition<flagRobotStationMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRobotStationMaintenance';
    description: 'Flags a robot station for maintenance, updating the last maintenance timestamp and operational status.';
    displayName: 'Flag Robot Station Maintenance';
    modifiedEntities: {
      RobotStation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRobotStationMaintenance.ParamsDefinition;
    rid: 'ri.action.flag-robot-station-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-robot-station-maintenance';

    signatures: flagRobotStationMaintenance.Signatures;
  };
  apiName: 'flagRobotStationMaintenance';
  type: 'action';
  unsanitizedApiName: 'flag-robot-station-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRobotStationMaintenance: flagRobotStationMaintenance = {
  apiName: 'flagRobotStationMaintenance',
  type: 'action',
  unsanitizedApiName: 'flag-robot-station-maintenance',
  osdkMetadata: $osdkMetadata,
};
