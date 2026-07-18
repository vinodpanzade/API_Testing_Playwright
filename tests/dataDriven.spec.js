// Import Playwright test and expect modules
const { test, expect } = require('@playwright/test');
// Import custom API client utility
const ApiClient = require('../utils/apiClient');
// Import the multi-set test data from our fixture
const testDataSets = require('../fixtures/dataDriven.json');

// Grouping Data Driven API tests
test.describe('Data Driven API Tests', () => {
    let apiClient; // Variable to hold the ApiClient instance

    // Hook to initialize ApiClient before each test iteration
    test.beforeEach(async ({ request }) => {
        apiClient = new ApiClient(request);
    });

    /**
     * Data-Driven Testing Logic:
     * We iterate through the array of data defined in dataDriven.json.
     * Each object in the array will trigger a new independent test case.
     */
    for (const data of testDataSets) {
        
        test(`Data Driven Test: ${data.testCase}`, async () => {
            // Step 1: Send a POST request using the data from the current iteration (wrapped in data option)
            const response = await apiClient.post('/posts', {
                data: {
                    title: data.title,
                    body: data.body,
                    userId: data.userId
                }
            });

            // Step 2: Assert that the status is 201 (Created)
            expect(response.status()).toBe(201);

            // Step 3: Parse response body to verify the server echoed our data correctly
            const body = await response.json();
            
            // Assert and compare the response data against our input data set
            expect(body.title).toBe(data.title);
            expect(body.body).toBe(data.body);
            expect(body.userId).toBe(data.userId);
            
            // Log verification for clarity in reports
            console.log(`Successfully validated Data Set: ${data.testCase}`);
        });
    }
});
