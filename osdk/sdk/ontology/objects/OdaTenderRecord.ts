import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type { MofaPolicyFramework } from './MofaPolicyFramework.js';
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

export namespace OdaTenderRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eligibilityDeadline'
    | 'entityId'
    | 'estimatedValueYen'
    | 'executionMode'
    | 'fundingAgency'
    | 'governanceStatus'
    | 'isEligible'
    | 'tenderId'
    | 'tenderTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingFrameworks: MofaPolicyFramework.ObjectSet;
    readonly operatorEntity: $SingleLinkAccessor<OperatorEntity>;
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
     *   display name: 'EligibilityDeadline'
     */
    readonly eligibilityDeadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValueYen'
     */
    readonly estimatedValueYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FundingAgency'
     */
    readonly fundingAgency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEligible'
     */
    readonly isEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderId'
     */
    readonly tenderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenderTitle'
     */
    readonly tenderTitle: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OdaTenderRecord, OdaTenderRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OdaTenderRecord.Props = keyof OdaTenderRecord.Props,
  > = $Osdk.Instance<OdaTenderRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OdaTenderRecord.Props = keyof OdaTenderRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OdaTenderRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OdaTenderRecord';
  primaryKeyApiName: 'tenderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OdaTenderRecord.ObjectSet;
    props: OdaTenderRecord.Props;
    linksType: OdaTenderRecord.Links;
    strictProps: OdaTenderRecord.StrictProps;
    requiredProps: 'tenderId';
    apiName: 'OdaTenderRecord';
    description: 'A specific ODA or JICA-funded tender opportunity tracked for eligibility screening.';
    displayName: 'ODA Tender Record';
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
      governingFrameworks: $ObjectMetadata.Link<MofaPolicyFramework, true>;
      operatorEntity: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tenderId';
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
       *   display name: 'EligibilityDeadline'
       */
      eligibilityDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValueYen'
       */
      estimatedValueYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FundingAgency'
       */
      fundingAgency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEligible'
       */
      isEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderId'
       */
      tenderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderTitle'
       */
      tenderTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OdaTenderRecord';
    status: 'ACTIVE';
    titleProperty: 'tenderId';
    type: 'object';
    visibility: undefined;
  };
}

export const OdaTenderRecord = {
  type: 'object',
  apiName: 'OdaTenderRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tenderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OdaTenderRecord',
  },
} satisfies OdaTenderRecord & { internalDoNotUseMetadata: { rid: string } } as OdaTenderRecord;
