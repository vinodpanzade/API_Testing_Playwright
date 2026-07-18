// Import Playwright test and expect modules
const { test, expect } = require('@playwright/test');
// Import custom API client utility
const ApiClient = require('../utils/apiClient');

// Grouping Status Code Validation tests
test.describe('HTTP Status Code Validation', () => {
    let apiClient; // Variable to hold the ApiClient instance

    // Hook to initialize ApiClient before each test
    test.beforeEach(async ({ request }) => {
        // Create an instance of our helper class
        apiClient = new ApiClient(request);
    });

    // Test for a standard successful GET
    test('200 OK - Successful GET', async () => {
        // Send a request to a valid endpoint
        const response = await apiClient.get('/posts/1');
        // Assert status is 200
        expect(response.status()).toBe(200);
    });

    // Test for a standard successful POST
    test('201 Created - Successful POST', async () => {
        // Send a creation request with minimum valid data (wrapped in data option)
        const response = await apiClient.post('/posts', { 
            data: { 
                title: 'Quality Engineering Best Practices', 
                body: 'Automation should be reliable, maintainable, and readable.', 
                userId: 1 
            } 
        });

        // Assert status is 201
        expect(response.status()).toBe(201);
    });

    // Negative test for a missing resource
    test('404 Not Found - Invalid Endpoint', async () => {
        // Send a request to an intentionally broken URL path
        const response = await apiClient.get('/nonexistent-page-12345');
        // Assert status is 404
        expect(response.status()).toBe(404);
    });

    // --- Targeted Negative Testing using httpbin.org ---
    
    // Explicitly testing Authentication Error handling
    test('401 Unauthorized', async () => {
        // Use httpbin.org which is designed for testing specific status codes
        const response = await apiClient.get('https://httpbin.org/status/401');
        // Assert status is 401
        expect(response.status()).toBe(401);
    });

    // Explicitly testing Permission Error handling
    test('403 Forbidden', async () => {
        // Call httpbin to return a 403 Forbidden response
        const response = await apiClient.get('https://httpbin.org/status/403');
        // Assert status is 403
        expect(response.status()).toBe(403);
    });

    // Explicitly testing Server Failure handling
    test('500 Internal Server Error', async () => {
        // Call httpbin to return a 500 Server Error response
        const response = await apiClient.get('https://httpbin.org/status/500');
        // Assert status is 500
        expect(response.status()).toBe(500);
    });

    // Explicitly testing Maintenance/Overload scenarios
    test('503 Service Unavailable', async () => {
        // Call httpbin to return a 503 Service Unavailable response
        const response = await apiClient.get('https://httpbin.org/status/503');
        // Assert status is 503
        expect(response.status()).toBe(503);
    });
});
