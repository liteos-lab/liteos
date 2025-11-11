#!/usr/bin/env node

// Thin shim that defers to @liteos/cli's binary (ESM).
// Keeps this package as an alias while ensuring the same behavior.
import '@liteos/cli/dist/index.js';
