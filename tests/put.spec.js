// Import Playwright test and expect modules
const { test, expect } = require('@playwright/test');
// Import custom API client utility
const ApiClient = require('../utils/apiClient');
// Import data generator for the updated payload
const DataGenerator = require('../utils/dataGenerator');
// Import static test data
const testData = require('../fixtures/testData.json');

// Grouping PUT API tests
test.describe('PUT API Tests', () => {
    let apiClient; // Variable to hold the ApiClient instance

    // Hook to initialize ApiClient before each test
    test.beforeEach(async ({ request }) => {
        // Create an instance of our helper class with the native request context
        apiClient = new ApiClient(request);
    });

    // Test case for updating an existing post
    test('should update post details successfully', async () => {
        // Step 1: Generate random data for the update
        const updateData = DataGenerator.generateUpdatePost();
        // Step 2: Send the PUT request to update the resource at the identified endpoint
        const response = await apiClient.put(testData.endpoints.singlePost, { data: updateData });

        // Step 3: Assert that the response status is 200 (OK)
        expect(response.status()).toBe(200);
        
        // Step 4: Parse response body to verify the updates
        const body = await response.json();
        // Assert that the updated title matches the new data we sent
        expect(body.title).toBe(updateData.title);
        // Assert that the updated body matches the new data we sent
        expect(body.body).toBe(updateData.body);
    });
});
