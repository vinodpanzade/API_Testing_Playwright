// Import Playwright test and expect modules
const { test, expect } = require('@playwright/test');
// Import custom API client utility
const ApiClient = require('../utils/apiClient');
// Import data generator utility for dynamic payloads
const DataGenerator = require('../utils/dataGenerator');
// Import schema validator utility
const SchemaValidator = require('../utils/schemaValidator');
// Import the expected JSON schema for posts
const postSchema = require('../schemas/postSchema.json');
// Import static test data (endpoints)
const testData = require('../fixtures/testData.json');

// Grouping POST API tests
test.describe('POST API Tests', () => {
    let apiClient; // Variable to hold the ApiClient instance

    // Hook to initialize ApiClient before each test
    test.beforeEach(async ({ request }) => {
        // Initialize the client with Playwright's default request object
        apiClient = new ApiClient(request);
    });

    // Test case for creating a new post
    test('should create a new post successfully', async () => {

        // Step 1: Generate dynamic post data using Faker
        const postData = DataGenerator.generatePost();
        // Step 2: Send a POST request with the generated data
        const response = await apiClient.post(testData.endpoints.posts, { data: postData });

        // Step 3: Assert that the status is 201 (Created)
        expect(response.status()).toBe(201);

        // Step 4: Parse response body to verify the content
        const body = await response.json();
        // console.log(body);
        // Assert that the 'title' in response matches our requested 'title'
        expect(body.title).toBe(postData.title);
        // Assert that the 'body' in response matches our requested 'body'
        expect(body.body).toBe(postData.body);
        // Assert that the 'userId' in response matches our requested 'userId'
        expect(body.userId).toBe(postData.userId);
        // Assert that the server assigned an 'id' to the new resource
        expect(body.id).toBeDefined();

        // Step 5: Perform Schema Validation (Contract Testing)
        // Pass the schema and the actual response body to the validator
        const validationResult = SchemaValidator.validate(postSchema, body);
        // Assert that the schema validation passed without errors
        expect(validationResult.valid, `Schema validation failed: ${validationResult.errors}`).toBe(true);
    });
});
