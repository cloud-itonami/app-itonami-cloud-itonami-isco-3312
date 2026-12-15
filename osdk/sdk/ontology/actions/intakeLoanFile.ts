import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeLoanFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationDate: {
      displayName: 'ApplicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    borrowerName: {
      displayName: 'BorrowerName';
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
    currencyCode: {
      displayName: 'CurrencyCode';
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loanAmount: {
      displayName: 'LoanAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Creates a new loan file from borrower-submitted application data and initiates the underwriting pipeline at the intake stage.
   */
  export interface Params {
    readonly applicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly borrowerName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loanAmount: ActionParam.PrimitiveType<'double'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new loan file from borrower-submitted application data and initiates the underwriting pipeline at the intake stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeLoanFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeLoanFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new loan file from borrower-submitted application data and initiates the underwriting pipeline at the intake stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [applicationDate]
 * @param {ActionParam.PrimitiveType<"string">} borrowerName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"double">} loanAmount
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeLoanFile extends ActionDefinition<intakeLoanFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeLoanFile';
    description: 'Creates a new loan file from borrower-submitted application data and initiates the underwriting pipeline at the intake stage.';
    displayName: 'Intake Loan File';
    modifiedEntities: {
      LoanFile: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeLoanFile.ParamsDefinition;
    rid: 'ri.action.intake-loan-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-loan-file';

    signatures: intakeLoanFile.Signatures;
  };
  apiName: 'intakeLoanFile';
  type: 'action';
  unsanitizedApiName: 'intake-loan-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeLoanFile: intakeLoanFile = {
  apiName: 'intakeLoanFile',
  type: 'action',
  unsanitizedApiName: 'intake-loan-file',
  osdkMetadata: $osdkMetadata,
};
