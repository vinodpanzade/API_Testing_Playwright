const base = require('@playwright/test');
const ApiClient = require('./apiClient');

// Extend base test to include apiClient as a fixture
exports.test = base.test.extend({
    apiClient: async ({ request }, use) => {
        // Initialize the client
        const client = new ApiClient(request);
        
        // Pass the client to the test
        await use(client);
    },
});

exports.expect = base.expect;
