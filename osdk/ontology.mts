import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFarmWorkerProfile = defineObject({
  apiName: "FarmWorkerProfile",
  displayName: "Farm Worker Profile",
  pluralDisplayName: "Farm Worker Profiles",
  description: "A registered skilled agricultural, forestry or fishery worker profile within the ISCO-08 major group 6 taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    workerName: str(),
    regionCode: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "An auditable evidence artifact produced by the isco6_evidence pipeline for compliance and skills verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    sourceScript: str(),
    capturedAt: ts(),
    verified: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Bot Profile",
  pluralDisplayName: "Hermes Bot Profiles",
  description: "A Hermes automation profile configuration governing scheduled evidence collection and governance tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileSlug: str(),
    soulDirective: str(),
    cronSchedule: str(),
    enabled: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsCase = defineObject({
  apiName: "PhysicsCase",
  displayName: "Physics Case",
  pluralDisplayName: "Physics Cases",
  description: "A physics.edn case definition used to model agricultural scenarios such as seedling-pot setup or feed-bag delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseName: str(),
    scenarioType: str(),
    simulationCount: int(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorArtifact = defineObject({
  apiName: "VendorArtifact",
  displayName: "Vendor Artifact",
  pluralDisplayName: "Vendor Artifacts",
  description: "A vendored runtime or consent artifact pinned for restricted-wasm-v1 compatibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    pinnedVersion: str(),
    licenseType: str(),
    restrictedWasm: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A governance rule or policy directive issued by the agriculture-governor for compliance enforcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    severity: str(),
    issuedAt: ts(),
    enforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkerEvidenceTrail = defineLink({
  apiName: "workerEvidenceTrail",
  one: {
    object: objFarmWorkerProfile,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "workerProfile",
      displayName: "workerProfile",
      pluralDisplayName: "workerProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileGovernanceLink = defineLink({
  apiName: "profileGovernanceLink",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "governanceDirectives",
      displayName: "governanceDirectives",
      pluralDisplayName: "governanceDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "governingProfile",
      displayName: "governingProfile",
      pluralDisplayName: "governingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhysicsCaseWorkerLink = defineLink({
  apiName: "physicsCaseWorkerLink",
  one: {
    object: objPhysicsCase,
    metadata: {
      apiName: "assignedWorkers",
      displayName: "assignedWorkers",
      pluralDisplayName: "assignedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmWorkerProfile,
    metadata: {
      apiName: "physicsCase",
      displayName: "physicsCase",
      pluralDisplayName: "physicsCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorArtifactGovernanceLink = defineLink({
  apiName: "vendorArtifactGovernanceLink",
  one: {
    object: objVendorArtifact,
    metadata: {
      apiName: "governanceDirectives",
      displayName: "governanceDirectives",
      pluralDisplayName: "governanceDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "governingArtifact",
      displayName: "governingArtifact",
      pluralDisplayName: "governingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidencePhysicsLink = defineLink({
  apiName: "evidencePhysicsLink",
  one: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "physicsCases",
      displayName: "physicsCases",
      pluralDisplayName: "physicsCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsCase,
    metadata: {
      apiName: "evidenceRecord",
      displayName: "evidenceRecord",
      pluralDisplayName: "evidenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWorkerProfile = defineCreateObjectAction({
  objectType: objFarmWorkerProfile,
  apiName: "register-worker-profile",
  displayName: "Register Worker Profile",
  description: "Registers a new skilled agricultural, forestry or fishery worker profile with ISCO-08 code assignment and initial verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    workerName: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEvidenceRecord = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "verify-evidence-record",
  displayName: "Verify Evidence Record",
  description: "Marks an evidence record as verified by the agriculture-governor after confidence score threshold is met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    sourceScript: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerIsco6EvidenceRun = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "trigger-isco6-evidence-run",
  displayName: "Trigger ISCO-6 Evidence Run",
  description: "Manually triggers the isco6_evidence pipeline (Clojure or Python) to collect new evidence artifacts for the profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileSlug: reqStr(),
    soulDirective: reqStr(),
    cronSchedule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Issues a new governance directive (fair-hiring, skills-mobility, or local-jobs) with specified severity and enforcement status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    severity: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinVendorArtifact = defineCreateObjectAction({
  objectType: objVendorArtifact,
  apiName: "pin-vendor-artifact",
  displayName: "Pin Vendor Artifact",
  description: "Pins a new or updated vendor artifact version for restricted-wasm-v1 compatibility tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    pinnedVersion: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateWorkerProfile = defineCreateObjectAction({
  objectType: objFarmWorkerProfile,
  apiName: "deactivate-worker-profile",
  displayName: "Deactivate Worker Profile",
  description: "Sets the active status of a worker profile to false, halting evidence collection and Hermes scheduling for that worker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    workerName: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
