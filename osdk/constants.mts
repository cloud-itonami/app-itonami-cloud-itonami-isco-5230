export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5230" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-523-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cashierticketingisco5230" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5230" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cashier & Ticketing Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent cashier/ticket-clerk practice (ISCO-08 5230) where a point-of-sale-assist robot performs physical bagging, receipt printing, and till-drawer handling under a gover" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cashier-ticketing-isco-5230-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CashierTransaction": "transactionId",
  "TicketIssuance": "issuanceId",
  "TillDrawerSession": "sessionId",
  "GovernorGate": "gateId",
  "RobotStation": "stationId",
  "ReconciliationLedger": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "open-till-drawer-session": {
    "objectType": "TillDrawerSession",
    "primaryKey": "sessionId"
  },
  "close-till-drawer-session": {
    "objectType": "TillDrawerSession",
    "primaryKey": "sessionId"
  },
  "submit-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "record-reconciliation-entry": {
    "objectType": "ReconciliationLedger",
    "primaryKey": "ledgerEntryId"
  },
  "issue-ticket": {
    "objectType": "TicketIssuance",
    "primaryKey": "issuanceId"
  },
  "flag-robot-station-maintenance": {
    "objectType": "RobotStation",
    "primaryKey": "stationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
