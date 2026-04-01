import { defineConfig } from 'cypress';

export default defineConfig({
  // Public configuration values moved from the `env` block
  stagingUrl: 'https://staging.demoqa.com',
  practiceApi: 'https://api.practicesoftwaretesting.com',
  orangeHrm: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',

  e2e: {
    baseUrl: 'https://demoqa.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    supportFile: 'cypress/support/e2e.ts', // Explicitly tell Cypress to use the TypeScript support file
    allowCypressEnv: false, // Disable the insecure Cypress.env() synchronous command
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'webpack',
    },
  },
  env: {
    // This object is now reserved for sensitive values, which are loaded
    // from cypress.env.json and accessed via the async cy.env() command.
  },
});
