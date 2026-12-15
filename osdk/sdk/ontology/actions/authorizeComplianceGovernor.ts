import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeComplianceGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeTenderCount: {
      displayName: 'ActiveTenderCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewDate: {
      displayName: 'LastReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Authorize a compliance governor to conduct eligibility screenings and issue governance determinations.
   */
  export interface Params {
    readonly activeTenderCount: ActionParam.PrimitiveType<'integer'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authorize a compliance governor to conduct eligibility screenings and issue governance determinations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeComplianceGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeComplianceGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authorize a compliance governor to conduct eligibility screenings and issue governance determinations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeTenderCount
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeComplianceGovernor extends ActionDefinition<authorizeComplianceGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeComplianceGovernor';
    description: 'Authorize a compliance governor to conduct eligibility screenings and issue governance determinations.';
    displayName: 'Authorize Compliance Governor';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeComplianceGovernor.ParamsDefinition;
    rid: 'ri.action.authorize-compliance-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-compliance-governor';

    signatures: authorizeComplianceGovernor.Signatures;
  };
  apiName: 'authorizeComplianceGovernor';
  type: 'action';
  unsanitizedApiName: 'authorize-compliance-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeComplianceGovernor: authorizeComplianceGovernor = {
  apiName: 'authorizeComplianceGovernor',
  type: 'action',
  unsanitizedApiName: 'authorize-compliance-governor',
  osdkMetadata: $osdkMetadata,
};
