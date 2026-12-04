import { LambdaRuntime } from 'projen/lib/awscdk';

export class Defaults {
  static readonly DEFAULT_NODE_VERSION = '24';
  static readonly DEFAULT_LAMBDA_RUNTIME = LambdaRuntime.NODEJS_24_X;
  static readonly DEFAULT_LICENSE = 'EUPL-1.2';
  /**
   * jsii 5.9 reaches End-of-Support on 2027-01-01; jsii 6.0 compiles against TypeScript 6.0.
   * ts-jest crashes in jsii projects on TypeScript 4.x.
   */
  static readonly DEFAULT_TYPESCRIPT_VERSION = '~6.0.0';
  /**
  * Jest 30 with experimental VM modules: projen (>= 0.105) depends on the ESM-only
  * dax package, which Jest 29 cannot load. Project-specific jestOptions are kept.
  */
  static readonly DEFAULT_JEST_OPTIONS = {
    jestVersion: '^30',
    experimentalVmModules: true,
  };
}