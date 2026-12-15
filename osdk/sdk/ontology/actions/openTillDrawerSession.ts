import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openTillDrawerSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    closingBalance: {
      displayName: 'ClosingBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discrepancyAmount: {
      displayName: 'DiscrepancyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    openingBalance: {
      displayName: 'OpeningBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stationId: {
      displayName: 'StationId';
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
   * Opens a new till drawer session for a robot station, recording the opening cash balance and initiating the shift.
   */
  export interface Params {
    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly closingBalance: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discrepancyAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly openingBalance: ActionParam.PrimitiveType<'double'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly stationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new till drawer session for a robot station, recording the opening cash balance and initiating the shift.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openTillDrawerSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openTillDrawerSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new till drawer session for a robot station, recording the opening cash balance and initiating the shift.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"double">} closingBalance
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} discrepancyAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"double">} openingBalance
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} [stationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openTillDrawerSession extends ActionDefinition<openTillDrawerSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openTillDrawerSession';
    description: 'Opens a new till drawer session for a robot station, recording the opening cash balance and initiating the shift.';
    displayName: 'Open Till Drawer Session';
    modifiedEntities: {
      TillDrawerSession: {
        created: true;
        modified: false;
      };
    };
    parameters: openTillDrawerSession.ParamsDefinition;
    rid: 'ri.action.open-till-drawer-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-till-drawer-session';

    signatures: openTillDrawerSession.Signatures;
  };
  apiName: 'openTillDrawerSession';
  type: 'action';
  unsanitizedApiName: 'open-till-drawer-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const openTillDrawerSession: openTillDrawerSession = {
  apiName: 'openTillDrawerSession',
  type: 'action',
  unsanitizedApiName: 'open-till-drawer-session',
  osdkMetadata: $osdkMetadata,
};
