import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5230 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCashierTransaction = defineObject({
  apiName: "CashierTransaction",
  displayName: "Cashier Transaction",
  pluralDisplayName: "Cashier Transactions",
  description: "A single point-of-sale transaction record produced by the POS-assist robot, including line items, payment method, and reconciliation status.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    terminalId: str(),
    totalAmount: dbl(),
    paymentMethod: str(),
    reconciliationStatus: str(),
    occurredAt: ts(),
    isRefund: bool(),
    issuanceId: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTicketIssuance = defineObject({
  apiName: "TicketIssuance",
  displayName: "Ticket Issuance",
  pluralDisplayName: "Ticket Issuances",
  description: "A record of a ticket or pass issued by the cashier/ticket clerk, such as transit tickets, event passes, or admission vouchers.",
  primaryKeyPropertyApiName: "issuanceId",
  titlePropertyApiName: "issuanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    issuanceId: str(),
    ticketType: str(),
    fareAmount: dbl(),
    validFrom: ts(),
    validUntil: ts(),
    issuedByRobot: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTillDrawerSession = defineObject({
  apiName: "TillDrawerSession",
  displayName: "Till Drawer Session",
  pluralDisplayName: "Till Drawer Sessions",
  description: "A session record tracking the physical cash drawer state during a shift, including opening balance, closing balance, and any discrepancies.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    openingBalance: dbl(),
    closingBalance: dbl(),
    discrepancyAmount: dbl(),
    openedAt: ts(),
    closedAt: ts(),
    stationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance gate record that tracks whether a proposed action was approved or blocked by the Cashier Ticketing Governor, enforcing safety-critical thresholds.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    actionCategory: str(),
    thresholdExceeded: bool(),
    requiresHumanSignoff: bool(),
    decision: str(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotStation = defineObject({
  apiName: "RobotStation",
  displayName: "Robot Station",
  pluralDisplayName: "Robot Stations",
  description: "A physical point-of-sale-assist robot station that performs bagging, receipt printing, and till-drawer handling under actor governance.",
  primaryKeyPropertyApiName: "stationId",
  titlePropertyApiName: "stationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stationId: str(),
    locationLabel: str(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    uptimePercent: dbl(),
    transactionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationLedger = defineObject({
  apiName: "ReconciliationLedger",
  displayName: "Reconciliation Ledger",
  pluralDisplayName: "Reconciliation Ledgers",
  description: "An audit ledger entry that records the reconciliation of transactions against drawer sessions, ensuring the practice keeps its own transaction records.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    expectedTotal: dbl(),
    actualTotal: dbl(),
    variance: dbl(),
    isBalanced: bool(),
    recordedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTransactionBelongsToStation = defineLink({
  apiName: "transactionBelongsToStation",
  one: {
    object: objCashierTransaction,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotStation,
    metadata: {
      apiName: "station",
      displayName: "station",
      pluralDisplayName: "station",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const linkTicketIssuanceLinkedToTransaction = defineLink({
  apiName: "ticketIssuanceLinkedToTransaction",
  one: {
    object: objTicketIssuance,
    metadata: {
      apiName: "issuances",
      displayName: "issuances",
      pluralDisplayName: "issuances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCashierTransaction,
    metadata: {
      apiName: "transaction",
      displayName: "transaction",
      pluralDisplayName: "transaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issuanceId",
});

export const linkTillDrawerSessionCoveredByLedger = defineLink({
  apiName: "tillDrawerSessionCoveredByLedger",
  one: {
    object: objTillDrawerSession,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationLedger,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkGovernorGateGatesTransaction = defineLink({
  apiName: "governorGateGatesTransaction",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCashierTransaction,
    metadata: {
      apiName: "transactionRef4",
      displayName: "transactionRef4",
      pluralDisplayName: "transactionRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkRobotStationHostsDrawerSession = defineLink({
  apiName: "robotStationHostsDrawerSession",
  one: {
    object: objRobotStation,
    metadata: {
      apiName: "drawerSessions",
      displayName: "drawerSessions",
      pluralDisplayName: "drawerSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTillDrawerSession,
    metadata: {
      apiName: "station",
      displayName: "station",
      pluralDisplayName: "station",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stationId",
});

export const actionOpenTillDrawerSession = defineCreateObjectAction({
  objectType: objTillDrawerSession,
  apiName: "open-till-drawer-session",
  displayName: "Open Till Drawer Session",
  description: "Opens a new till drawer session for a robot station, recording the opening cash balance and initiating the shift.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    openingBalance: reqDbl(),
    closingBalance: reqDbl(),
    discrepancyAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseTillDrawerSession = defineCreateObjectAction({
  objectType: objTillDrawerSession,
  apiName: "close-till-drawer-session",
  displayName: "Close Till Drawer Session",
  description: "Closes the active till drawer session, recording the closing balance and computing any discrepancy.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    openingBalance: reqDbl(),
    closingBalance: reqDbl(),
    discrepancyAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "submit-governor-gate",
  displayName: "Submit Governor Gate",
  description: "Submits a proposed action to the Cashier Ticketing Governor for evaluation against safety-critical thresholds.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    actionCategory: reqStr(),
    thresholdExceeded: reqBool(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordReconciliationEntry = defineCreateObjectAction({
  objectType: objReconciliationLedger,
  apiName: "record-reconciliation-entry",
  displayName: "Record Reconciliation Entry",
  description: "Records a reconciliation ledger entry comparing transaction totals against drawer session balances.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    expectedTotal: reqDbl(),
    actualTotal: reqDbl(),
    variance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTicket = defineCreateObjectAction({
  objectType: objTicketIssuance,
  apiName: "issue-ticket",
  displayName: "Issue Ticket",
  description: "Issues a new ticket or pass linked to the current cashier transaction.",
  status: "active",
  parameterConfiguration: {
    issuanceId: reqStr(),
    ticketType: reqStr(),
    fareAmount: reqDbl(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRobotStationMaintenance = defineCreateObjectAction({
  objectType: objRobotStation,
  apiName: "flag-robot-station-maintenance",
  displayName: "Flag Robot Station Maintenance",
  description: "Flags a robot station for maintenance, updating the last maintenance timestamp and operational status.",
  status: "active",
  parameterConfiguration: {
    stationId: reqStr(),
    locationLabel: reqStr(),
    isOperational: reqBool(),
    lastMaintenanceAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
