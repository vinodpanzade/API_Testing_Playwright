const { test, expect } = require("../utils/testFixtures");
const testData = require("../fixtures/testData.json");

test.describe("GET API Tests (Refactored with Fixtures)", () => {
  test("should fetch single post details", async ({ apiClient }) => {
    // Step 1: Execute request and measure time manually for SLA check
    const start = Date.now();
    const response = await apiClient.get(testData.endpoints.singlePost);
    const duration = Date.now() - start;

    const body = await response.json();
    console.log(body);
    // Step 2: Core assertions
    expect(response.status()).toBe(200);

    // // Step 3: Performance assertion (SLA Check)
    // expect(
    //   duration,
    //   `Response time ${duration}ms exceeded SLA of 2000ms`,
    // ).toBeLessThan(2000);

    expect(body.id).toBe(1);
  });

  test("should return 404 for non-existent post", async ({ apiClient }) => {
    const response = await apiClient.get(testData.endpoints.nonExistentPost);
    expect(response.status()).toBe(404);
  });
  
});
