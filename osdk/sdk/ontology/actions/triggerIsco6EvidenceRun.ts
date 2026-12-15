import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerIsco6EvidenceRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cronSchedule: {
      displayName: 'CronSchedule';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enabled: {
      displayName: 'Enabled';
      multiplicity: false;
      nullable: true;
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
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileSlug: {
      displayName: 'ProfileSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soulDirective: {
      displayName: 'SoulDirective';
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
  };

  /**
   * Manually triggers the isco6_evidence pipeline (Clojure or Python) to collect new evidence artifacts for the profile.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cronSchedule: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileSlug: ActionParam.PrimitiveType<'string'>;

    readonly soulDirective: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Manually triggers the isco6_evidence pipeline (Clojure or Python) to collect new evidence artifacts for the profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerIsco6EvidenceRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerIsco6EvidenceRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Manually triggers the isco6_evidence pipeline (Clojure or Python) to collect new evidence artifacts for the profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cronSchedule
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enabled]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} profileSlug
 * @param {ActionParam.PrimitiveType<"string">} soulDirective
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerIsco6EvidenceRun extends ActionDefinition<triggerIsco6EvidenceRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerIsco6EvidenceRun';
    description: 'Manually triggers the isco6_evidence pipeline (Clojure or Python) to collect new evidence artifacts for the profile.';
    displayName: 'Trigger ISCO-6 Evidence Run';
    modifiedEntities: {
      HermesProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerIsco6EvidenceRun.ParamsDefinition;
    rid: 'ri.action.trigger-isco6-evidence-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-isco6-evidence-run';

    signatures: triggerIsco6EvidenceRun.Signatures;
  };
  apiName: 'triggerIsco6EvidenceRun';
  type: 'action';
  unsanitizedApiName: 'trigger-isco6-evidence-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerIsco6EvidenceRun: triggerIsco6EvidenceRun = {
  apiName: 'triggerIsco6EvidenceRun',
  type: 'action',
  unsanitizedApiName: 'trigger-isco6-evidence-run',
  osdkMetadata: $osdkMetadata,
};
