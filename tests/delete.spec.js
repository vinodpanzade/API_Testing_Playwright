// Import Playwright test and expect modules
const { test, expect } = require('@playwright/test');
// Import custom API client utility
const ApiClient = require('../utils/apiClient');
// Import static test data
const testData = require('../fixtures/testData.json');

// Grouping DELETE API tests
test.describe('DELETE API Tests', () => {
    
    let apiClient; // Variable to hold the ApiClient instance

    // Hook to initialize ApiClient before each test
    test.beforeEach(async ({ request }) => {
        // Initialize the client
        apiClient = new ApiClient(request);
    });

    // Test case for deleting a resource
    test('should delete a post successfully', async () => {
        // Send a DELETE request to the specified endpoint
        const response = await apiClient.delete(testData.endpoints.singlePost);
        // Assert that the response status is 200 (OK). 
        // Note: Some APIs return 204 (No Content) for success, but JSONPlaceholder returns 200.
        expect(response.status()).toBe(200); 
    });

});
