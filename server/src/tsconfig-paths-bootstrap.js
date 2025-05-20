// This file is used to register ts-node with TypeScript module resolution
const tsConfigPaths = require('tsconfig-paths');
const tsConfig = require('../tsconfig.json');

const baseUrl = './'; // This must be specified
const cleanup = tsConfigPaths.register({
  baseUrl,
  paths: tsConfig.compilerOptions.paths || {},
});

// When path registration is no longer needed
// cleanup();
