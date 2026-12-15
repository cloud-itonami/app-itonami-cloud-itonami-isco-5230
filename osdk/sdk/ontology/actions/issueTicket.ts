import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueTicket {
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
    fareAmount: {
      displayName: 'FareAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuanceId: {
      displayName: 'IssuanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedByRobot: {
      displayName: 'IssuedByRobot';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ticketType: {
      displayName: 'TicketType';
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Issues a new ticket or pass linked to the current cashier transaction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuanceId: ActionParam.PrimitiveType<'string'>;

    readonly issuedByRobot?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ticketType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a new ticket or pass linked to the current cashier transaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueTicket.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueTicket.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a new ticket or pass linked to the current cashier transaction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fareAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuanceId
 * @param {ActionParam.PrimitiveType<"boolean">} [issuedByRobot]
 * @param {ActionParam.PrimitiveType<"string">} ticketType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface issueTicket extends ActionDefinition<issueTicket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueTicket';
    description: 'Issues a new ticket or pass linked to the current cashier transaction.';
    displayName: 'Issue Ticket';
    modifiedEntities: {
      TicketIssuance: {
        created: true;
        modified: false;
      };
    };
    parameters: issueTicket.ParamsDefinition;
    rid: 'ri.action.issue-ticket';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-ticket';

    signatures: issueTicket.Signatures;
  };
  apiName: 'issueTicket';
  type: 'action';
  unsanitizedApiName: 'issue-ticket';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueTicket: issueTicket = {
  apiName: 'issueTicket',
  type: 'action',
  unsanitizedApiName: 'issue-ticket',
  osdkMetadata: $osdkMetadata,
};
