// This file runs before every single spec file.
// We import commands.ts here so all custom commands are registered globally.
console.log('Loading cypress/support/e2e.ts');
import './commands';