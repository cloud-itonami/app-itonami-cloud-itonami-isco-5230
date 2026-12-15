import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TillDrawerSession } from './TillDrawerSession.js';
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

export namespace ReconciliationLedger {
  export type PropertyKeys =
    | 'actualTotal'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedTotal'
    | 'governanceStatus'
    | 'isBalanced'
    | 'ledgerEntryId'
    | 'recordedAt'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest'
    | 'variance';

  export interface Links {
    readonly ledgerEntry: $SingleLinkAccessor<TillDrawerSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualTotal'
     */
    readonly actualTotal: $PropType['double'] | undefined;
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
     *   display name: 'ExpectedTotal'
     */
    readonly expectedTotal: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBalanced'
     */
    readonly isBalanced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Variance'
     */
    readonly variance: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ReconciliationLedger, ReconciliationLedger.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReconciliationLedger.Props = keyof ReconciliationLedger.Props,
  > = $Osdk.Instance<ReconciliationLedger, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReconciliationLedger.Props = keyof ReconciliationLedger.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReconciliationLedger extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReconciliationLedger';
  primaryKeyApiName: 'ledgerEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReconciliationLedger.ObjectSet;
    props: ReconciliationLedger.Props;
    linksType: ReconciliationLedger.Links;
    strictProps: ReconciliationLedger.StrictProps;
    requiredProps: 'ledgerEntryId';
    apiName: 'ReconciliationLedger';
    description: 'An audit ledger entry that records the reconciliation of transactions against drawer sessions, ensuring the practice keeps its own transaction records.';
    displayName: 'Reconciliation Ledger';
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
      ledgerEntry: $ObjectMetadata.Link<TillDrawerSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ledgerEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualTotal'
       */
      actualTotal: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExpectedTotal'
       */
      expectedTotal: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBalanced'
       */
      isBalanced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Variance'
       */
      variance: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ReconciliationLedger';
    status: 'ACTIVE';
    titleProperty: 'ledgerEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReconciliationLedger = {
  type: 'object',
  apiName: 'ReconciliationLedger',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ledgerEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReconciliationLedger',
  },
} satisfies ReconciliationLedger & { internalDoNotUseMetadata: { rid: string } } as ReconciliationLedger;
