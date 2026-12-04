import { cdk } from 'projen';
import { GithubCredentials, PullRequestLintTrigger } from 'projen/lib/github';
import { NodePackageManager, NpmAccess } from 'projen/lib/javascript';
import { Defaults } from './src/defaults';

const organizationName = '@gemeentenijmegen';
const projectName = 'projen-project-type';
const packageName = `${organizationName}/${projectName}`;

const project = new cdk.JsiiProject({
  author: organizationName,
  authorAddress: 'devops@nijmegen.nl',
  repositoryUrl: 'https://github.com/GemeenteNijmegen/modules-projen.git',
  defaultReleaseBranch: 'main',
  majorVersion: 1,
  name: projectName,
  projenrcTs: true,
  typescriptVersion: Defaults.DEFAULT_TYPESCRIPT_VERSION,
  jestOptions: {
    jestVersion: '^30',
    experimentalVmModules: true,
  },
  license: 'EUPL-1.2',
  release: true,
  releaseToNpm: true,
  npmAccess: NpmAccess.PUBLIC,
  npmTrustedPublishing: true,
  packageManager: NodePackageManager.NPM,
  workflowNodeVersion: Defaults.DEFAULT_NODE_VERSION,
  devDeps: [
    'ts-node',
  ],
  peerDeps: [
    'projen@>=0.105.0',
    'constructs',
  ], // Make sure the consuming library will provide a projen version.
  packageName: packageName,
  githubOptions: {
    projenCredentials: GithubCredentials.fromApp(),
    pullRequestLintOptions: {
      trigger: PullRequestLintTrigger.PULL_REQUEST,
    },
  },
});

project.addTask('extract', { exec: 'cd dist/js && rm -rf package && tar -xzvf projen-project-type@*' });
project.addTask('bundle-templates', { exec: 'npx ts-node src/sample/bundletemplates.ts' });
project.tasks.tryFind('pre-compile')?.exec('npx projen bundle-templates');

project.synth();
