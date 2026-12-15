import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordReconciliationEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualTotal: {
      displayName: 'ActualTotal';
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
    expectedTotal: {
      displayName: 'ExpectedTotal';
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
    isBalanced: {
      displayName: 'IsBalanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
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
    variance: {
      displayName: 'Variance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records a reconciliation ledger entry comparing transaction totals against drawer session balances.
   */
  export interface Params {
    readonly actualTotal: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedTotal: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBalanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variance: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a reconciliation ledger entry comparing transaction totals against drawer session balances.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordReconciliationEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordReconciliationEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a reconciliation ledger entry comparing transaction totals against drawer session balances.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} actualTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} expectedTotal
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBalanced]
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} variance
 */
export interface recordReconciliationEntry extends ActionDefinition<recordReconciliationEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordReconciliationEntry';
    description: 'Records a reconciliation ledger entry comparing transaction totals against drawer session balances.';
    displayName: 'Record Reconciliation Entry';
    modifiedEntities: {
      ReconciliationLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: recordReconciliationEntry.ParamsDefinition;
    rid: 'ri.action.record-reconciliation-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-reconciliation-entry';

    signatures: recordReconciliationEntry.Signatures;
  };
  apiName: 'recordReconciliationEntry';
  type: 'action';
  unsanitizedApiName: 'record-reconciliation-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordReconciliationEntry: recordReconciliationEntry = {
  apiName: 'recordReconciliationEntry',
  type: 'action',
  unsanitizedApiName: 'record-reconciliation-entry',
  osdkMetadata: $osdkMetadata,
};
