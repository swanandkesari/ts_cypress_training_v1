const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    supportFile: 'cypress/support/e2e.ts', // Explicitly tell Cypress to use the TypeScript support file
  },

  component: {
    devServer: {
      framework: "react",
      bundler: "webpack",
    },
  },
});
