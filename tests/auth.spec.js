// const { test, expect } = require('@playwright/test');
// const ApiClient = require('../utils/apiClient');
// const testData = require("../fixtures/testData.json")

// test.describe('Authentication & Authorization Tests', () => {
//     let apiClient;

//     test.beforeEach(async ({ request }) => {
//         apiClient = new ApiClient(request);
//     });

//     // 🔐 TEST 2: Basic Authentication (httpbin)
//     test('Basic Authentication - Valid Credentials', async () => {
//         // httpbin.org/basic-auth/user/passwd expects 'user' and 'passwd'
//         // Base64 encoding of 'user:passwd' is 'dXNlcjpwYXNzd2Q='
//         const response = await apiClient.get(testData.endpoints.Bas64, {
//             headers: {
//                 'Authorization': 'Basic dXNlcjpwYXNzd2Q='
//             }
//         });
//         // console.log(response.json())
//         expect(response.status()).toBe(200);
//         const body = await response.json();
//         expect(body.authenticated).toBe(true);
//     });

//     // 🔐 TEST 3: Bearer Token Authorization (httpbin)
//     test('Bearer Token - Valid Token Access', async () => {
//         const fakeToken = 'my_secret_token_123';
//         const response = await apiClient.get(testData.endpoints.bearer, {
//             headers: {
//                 'Authorization': `Bearer ${fakeToken}`
//             }
//         });

//         expect(response.status()).toBe(200);
//         const body = await response.json();
//         expect(body.token).toBe(fakeToken);
//     });

//     // 🚫 TEST 4: Unauthorized Access (Negative Testing)
//     test('Unauthorized - Missing Token should return 401', async () => {
//         const response = await apiClient.get(testData.endpoints.bearer);
//         // Assert 401 Unauthorized
//         expect(response.status()).toBe(401);
//     });

//     // // 🚫 TEST 5: Forbidden Access (Negative Testing)
//     test('Forbidden - Invalid Basic Auth credentials', async () => {
//         const response = await apiClient.get(testData.endpoints.Bas64, {
//             headers: {
//                 'Authorization': 'Basic aW52YWxpZDpwYXNzd29yZA==' // 'invalid:password'
//             }
//         });
//         // 401 is usually returned by httpbin for bad credentials
//         expect(response.status()).toBe(401);
//     });
// });

const { test, expect } = require('@playwright/test');
const ApiClient = require('../utils/apiClient');
const testData = require("../fixtures/testData.json");

test.describe('Authentication & Authorization Tests',()=>{
    let apiClient;

    test.beforeEach(async ({request})=>{
        apiClient = new ApiClient(request);
    })
    test('Basic Authentication - Valid Credentials',async()=>{
        let response;
        let body;

        await test.step('Send GET request with valid Basic Authentication',async()=>{
            response=await apiClient.get(testData.endpoints.Bas64,{
                  headers: {
                    Authorization: 'Basic dXNlcjpwYXNzd2Q='
                }
            })
        })
        await test.step('verify status code 200',async()=>{
            expect(response.status()).toBe(200);
        })

            await test.step('Verify authentication response', async () => {
            body = await response.json();
            expect(body.authenticated).toBe(true);
        });

    })

      // 🔐 TEST 2: Bearer Token Authentication
    test('Bearer Token - Valid Token Access', async () => {

        const fakeToken = 'my_secret_token_123';
        let response;
        let body;

        await test.step('Send GET request with Bearer Token', async () => {
            response = await apiClient.get(testData.endpoints.bearer, {
                headers: {
                    Authorization: `Bearer ${fakeToken}`
                }
            });
        });

        await test.step('Verify status code is 200', async () => {
            expect(response.status()).toBe(200);
        });

        await test.step('Verify returned token', async () => {
            body = await response.json();
            expect(body.token).toBe(fakeToken);
        });
    });

       // 🚫 TEST 3: Unauthorized Access
    test('Unauthorized - Missing Token should return 401', async () => {

        let response;

        await test.step('Send request without Authorization header', async () => {
            response = await apiClient.get(testData.endpoints.bearer);
        });

        await test.step('Verify status code is 401', async () => {
            expect(response.status()).toBe(401);
        });
    });

       // 🚫 TEST 4: Invalid Basic Authentication
    test('Forbidden - Invalid Basic Auth credentials', async () => {

        let response;

        await test.step('Send GET request with invalid Basic Authentication', async () => {
            response = await apiClient.get(testData.endpoints.Bas64, {
                headers: {
                    Authorization: 'Basic aW52YWxpZDpwYXNzd29yZA=='
                }
            });
        });

        await test.step('Verify status code is 401', async () => {
            expect(response.status()).toBe(401);
        });
    });


})