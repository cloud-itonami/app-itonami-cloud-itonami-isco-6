import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinVendorArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedVersion: {
      displayName: 'PinnedVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    restrictedWasm: {
      displayName: 'RestrictedWasm';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Pins a new or updated vendor artifact version for restricted-wasm-v1 compatibility tracking.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly pinnedVersion: ActionParam.PrimitiveType<'string'>;

    readonly restrictedWasm?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pins a new or updated vendor artifact version for restricted-wasm-v1 compatibility tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinVendorArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinVendorArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pins a new or updated vendor artifact version for restricted-wasm-v1 compatibility tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} pinnedVersion
 * @param {ActionParam.PrimitiveType<"boolean">} [restrictedWasm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinVendorArtifact extends ActionDefinition<pinVendorArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinVendorArtifact';
    description: 'Pins a new or updated vendor artifact version for restricted-wasm-v1 compatibility tracking.';
    displayName: 'Pin Vendor Artifact';
    modifiedEntities: {
      VendorArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: pinVendorArtifact.ParamsDefinition;
    rid: 'ri.action.pin-vendor-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-vendor-artifact';

    signatures: pinVendorArtifact.Signatures;
  };
  apiName: 'pinVendorArtifact';
  type: 'action';
  unsanitizedApiName: 'pin-vendor-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinVendorArtifact: pinVendorArtifact = {
  apiName: 'pinVendorArtifact',
  type: 'action',
  unsanitizedApiName: 'pin-vendor-artifact',
  osdkMetadata: $osdkMetadata,
};
