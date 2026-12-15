import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotStation } from './RobotStation.js';
import type { TicketIssuance } from './TicketIssuance.js';
import type { GovernorGate } from './GovernorGate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CashierTransaction {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'governanceStatus'
    | 'isRefund'
    | 'issuanceId'
    | 'occurredAt'
    | 'paymentMethod'
    | 'reconciliationStatus'
    | 'terminalId'
    | 'totalAmount'
    | 'transactionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly transaction: $SingleLinkAccessor<TicketIssuance>;
    readonly transactionRef4: $SingleLinkAccessor<GovernorGate>;
    readonly transactions: RobotStation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRefund'
     */
    readonly isRefund: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuanceId'
     */
    readonly issuanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentMethod'
     */
    readonly paymentMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconciliationStatus'
     */
    readonly reconciliationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TerminalId'
     */
    readonly terminalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmount'
     */
    readonly totalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionId'
     */
    readonly transactionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CashierTransaction, CashierTransaction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CashierTransaction.Props = keyof CashierTransaction.Props,
  > = $Osdk.Instance<CashierTransaction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CashierTransaction.Props = keyof CashierTransaction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CashierTransaction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CashierTransaction';
  primaryKeyApiName: 'transactionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CashierTransaction.ObjectSet;
    props: CashierTransaction.Props;
    linksType: CashierTransaction.Links;
    strictProps: CashierTransaction.StrictProps;
    requiredProps: 'transactionId';
    apiName: 'CashierTransaction';
    description: 'A single point-of-sale transaction record produced by the POS-assist robot, including line items, payment method, and reconciliation status.';
    displayName: 'Cashier Transaction';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      transaction: $ObjectMetadata.Link<TicketIssuance, false>;
      transactionRef4: $ObjectMetadata.Link<GovernorGate, false>;
      transactions: $ObjectMetadata.Link<RobotStation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transactionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRefund'
       */
      isRefund: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceId'
       */
      issuanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentMethod'
       */
      paymentMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconciliationStatus'
       */
      reconciliationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TerminalId'
       */
      terminalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmount'
       */
      totalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionId'
       */
      transactionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CashierTransaction';
    status: 'ACTIVE';
    titleProperty: 'transactionId';
    type: 'object';
    visibility: undefined;
  };
}

export const CashierTransaction = {
  type: 'object',
  apiName: 'CashierTransaction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transactionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CashierTransaction',
  },
} satisfies CashierTransaction & { internalDoNotUseMetadata: { rid: string } } as CashierTransaction;
