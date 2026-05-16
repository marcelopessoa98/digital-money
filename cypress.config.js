const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'rvx5ft',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
