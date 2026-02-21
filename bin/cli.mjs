#!/usr/bin/env node

import { run } from '../src/index.mjs';

run().catch((error) => {
  console.error('\nInstallation failed:', error.message);
  process.exit(1);
});
