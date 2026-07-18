// Import Playwright test and expect modules
const { test, expect } = require('@playwright/test');
// Import custom API client utility
const ApiClient = require('../utils/apiClient');
// Import data generator for dynamic payloads
const DataGenerator = require('../utils/dataGenerator');

// Grouping Chaining tests (E2E API workflows)
test.describe('API Chaining Tests', () => {
    let apiClient; // Variable to hold the ApiClient instance
    let postId;    // Global variable to store the ID created in the first step

    // Hook to initialize ApiClient before the test flow
    test.beforeEach(async ({ request }) => {
        apiClient = new ApiClient(request);
    });

    // Integrated test case showing dependency between API calls
    test('Full Post Lifecycle (POST -> GET -> PUT -> DELETE)', async () => {
        // --- STEP 1: CREATE ---
        // 1. POST - Create Post
        const postData = DataGenerator.generatePost();
        // Send POST request (wrapped in data option)
        const createResponse = await apiClient.post('/posts', { data: postData });
        // Assert creation was successful (201)
        expect(createResponse.status()).toBe(201);
        // Extract the new ID from the response body
        const createBody = await createResponse.json();
        postId = createBody.id; // Store ID for subsequent steps

        // --- STEP 2: READ (Verification) ---
        // Verify we can fetch the details. 
        // Note: We use ID '1' here because JSONPlaceholder is a mock that doesn't persist new IDs.
        const getResponse = await apiClient.get(`/posts/1`); 
        // Assert fetch was successful (200)
        expect(getResponse.status()).toBe(200);


       
        // 3. UPDATE - Generate updated data
        const updateData = DataGenerator.generateUpdatePost();
        // Send PUT request using the ID from earlier (wrapped in data option)
        const updateResponse = await apiClient.put(`/posts/1`, { data: updateData });
        // Assert update was successful (200)
        expect(updateResponse.status()).toBe(200);
        

        // --- STEP 4: DELETE ---
        // Send DELETE request for the same resource
        const deleteResponse = await apiClient.delete(`/posts/1`);
        // Assert deletion was successful (200)
        expect(deleteResponse.status()).toBe(200);
        
    });
});
