import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OdaTenderRecord } from './OdaTenderRecord.js';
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

export namespace MofaPolicyFramework {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'frameworkId'
    | 'frameworkVersion'
    | 'governanceStatus'
    | 'isCurrent'
    | 'lastAmendmentDate'
    | 'ruleCount'
    | 'tenderId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly tenderRecords: $SingleLinkAccessor<OdaTenderRecord>;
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
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'FrameworkId'
     */
    readonly frameworkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FrameworkVersion'
     */
    readonly frameworkVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrent'
     */
    readonly isCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAmendmentDate'
     */
    readonly lastAmendmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleCount'
     */
    readonly ruleCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderId'
     */
    readonly tenderId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MofaPolicyFramework, MofaPolicyFramework.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MofaPolicyFramework.Props = keyof MofaPolicyFramework.Props,
  > = $Osdk.Instance<MofaPolicyFramework, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MofaPolicyFramework.Props = keyof MofaPolicyFramework.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MofaPolicyFramework extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MofaPolicyFramework';
  primaryKeyApiName: 'frameworkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MofaPolicyFramework.ObjectSet;
    props: MofaPolicyFramework.Props;
    linksType: MofaPolicyFramework.Links;
    strictProps: MofaPolicyFramework.StrictProps;
    requiredProps: 'frameworkId';
    apiName: 'MofaPolicyFramework';
    description: 'A versioned MOFA ODA policy framework document governing eligibility rules and tender-compliance standards.';
    displayName: 'MOFA Policy Framework';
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
      tenderRecords: $ObjectMetadata.Link<OdaTenderRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'frameworkId';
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
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FrameworkId'
       */
      frameworkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrameworkVersion'
       */
      frameworkVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrent'
       */
      isCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAmendmentDate'
       */
      lastAmendmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleCount'
       */
      ruleCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderId'
       */
      tenderId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MofaPolicyFramework';
    status: 'ACTIVE';
    titleProperty: 'frameworkId';
    type: 'object';
    visibility: undefined;
  };
}

export const MofaPolicyFramework = {
  type: 'object',
  apiName: 'MofaPolicyFramework',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'frameworkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MofaPolicyFramework',
  },
} satisfies MofaPolicyFramework & { internalDoNotUseMetadata: { rid: string } } as MofaPolicyFramework;
