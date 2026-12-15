import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CashierTransaction } from './CashierTransaction.js';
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

export namespace RobotStation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastMaintenanceAt'
    | 'locationLabel'
    | 'stationId'
    | 'transactionId'
    | 'updatedAt'
    | 'uptimePercent'
    | 'validationDigest';

  export interface Links {
    readonly drawerSessions: TillDrawerSession.ObjectSet;
    readonly station: $SingleLinkAccessor<CashierTransaction>;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceAt'
     */
    readonly lastMaintenanceAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LocationLabel'
     */
    readonly locationLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StationId'
     */
    readonly stationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TransactionId'
     */
    readonly transactionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UptimePercent'
     */
    readonly uptimePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RobotStation, RobotStation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotStation.Props = keyof RobotStation.Props,
  > = $Osdk.Instance<RobotStation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotStation.Props = keyof RobotStation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RobotStation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RobotStation';
  primaryKeyApiName: 'stationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RobotStation.ObjectSet;
    props: RobotStation.Props;
    linksType: RobotStation.Links;
    strictProps: RobotStation.StrictProps;
    requiredProps: 'stationId';
    apiName: 'RobotStation';
    description: 'A physical point-of-sale-assist robot station that performs bagging, receipt printing, and till-drawer handling under actor governance.';
    displayName: 'Robot Station';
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
      drawerSessions: $ObjectMetadata.Link<TillDrawerSession, true>;
      station: $ObjectMetadata.Link<CashierTransaction, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stationId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceAt'
       */
      lastMaintenanceAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocationLabel'
       */
      locationLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StationId'
       */
      stationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionId'
       */
      transactionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UptimePercent'
       */
      uptimePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RobotStation';
    status: 'ACTIVE';
    titleProperty: 'stationId';
    type: 'object';
    visibility: undefined;
  };
}

export const RobotStation = {
  type: 'object',
  apiName: 'RobotStation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RobotStation',
  },
} satisfies RobotStation & { internalDoNotUseMetadata: { rid: string } } as RobotStation;
