# ⚡ Playwright API Testing Framework

> A production-ready, scalable API testing framework built with **Playwright** and **Node.js** — engineered with senior SDET patterns for real-world CI/CD pipelines.

---

## 📋 Table of Contents

- [🔭 Overview](#-overview)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [🏗️ Architecture & Design](#️-architecture--design)
- [🧪 Test Suite Breakdown](#-test-suite-breakdown)
- [🎯 Advanced SDET Patterns](#-advanced-sdet-patterns)
- [📊 Framework Comparison](#-framework-comparison)
- [🌍 External APIs Used](#-external-apis-used)
- [⚙️ CI/CD Integration](#️-cicd-integration)
- [🤝 Contributing](#-contributing)

---

## 🔭 Overview

This framework is designed for engineers who need more than just "tests that pass." It demonstrates production-grade API testing practices including **contract testing**, **end-to-end chaining**, **data-driven automation**, and **security validation** — all structured for maintainability and scalability.

Whether you're setting up a new QA pipeline or evaluating framework choices, this project gives you a working, interview-ready reference implementation.

---

## 🛠️ Tech Stack

| Tool | Role |
|---|---|
| ⚡ [Playwright](https://playwright.dev/) | Core test runner and API request handling |
| 🟩 [Node.js](https://nodejs.org/) | Runtime environment |
| ✅ [Ajv](https://ajv.js.org/) | JSON Schema validation (contract testing) |
| 🎲 [Faker.js](https://fakerjs.dev/) | Synthetic, dynamic test data generation |
| 🔐 [dotenv](https://github.com/motdotla/dotenv) | Environment variable management |

---

## 📁 Project Structure

```
playwright-api-framework/
├── 🧪 tests/                   # Test specifications (.spec.js files)
├── 🔧 utils/                   # Reusable utilities
│   ├── ApiClient.js             # Centralized HTTP request wrapper
│   ├── DataGenerator.js         # Faker-powered dynamic data factory
│   ├── SchemaValidator.js       # Ajv-based JSON schema validation
│   └── testFixtures.js          # Custom Playwright fixture extensions
├── 📐 schemas/                  # JSON Schemas for contract validation
├── ⚙️  config/                   # Environment-specific configurations
├── 📦 fixtures/                 # Static test data (JSON arrays, edge cases)
├── 🔒 .env                      # Environment variables (not committed)
├── 🎭 playwright.config.js      # Playwright global configuration
├── 📄 package.json              # Project dependencies and scripts
└── 🔄 .github/
    └── workflows/               # GitHub Actions CI/CD pipeline
```

---

## 🚀 Getting Started

### ✅ Prerequisites

- Node.js v18+
- npm v8+

### 📦 Installation

```bash
git clone https://github.com/your-username/playwright-api-framework.git
cd playwright-api-framework
npm install
npx playwright install
```

### ▶️ Running Tests

```bash
# ▶ Run the full test suite
npx playwright test

# 📄 Run a specific spec file
npx playwright test tests/chaining.spec.js

# 🔍 Run tests matching a keyword
npx playwright test --grep "auth"

# 🖥️ Run in headed mode (useful for debugging)
npx playwright test --headed

# 🌐 Run in a specific environment
BASE_URL=https://staging.api.example.com npx playwright test
```

### 📊 Viewing Reports

```bash
# 📈 Open the built-in HTML report with trace viewer
npx playwright show-report
```

---

## 🏗️ Architecture & Design

### 🔩 Core Utility Layer

The framework is built around three reusable utilities that separate *test logic* from *infrastructure concerns*:

#### 🌐 `ApiClient.js` — The Request Wrapper

Centralises all HTTP operations. Automatically attaches headers (e.g., `Authorization`, `Content-Type`), logs every request and response with structured output, and measures response time for SLA assertions. Updating a shared header means touching one file, not dozens of tests.

```js
// Example usage
const response = await apiClient.post('/users', payload);
```

#### 🎲 `DataGenerator.js` — Dynamic Test Data

Uses Faker.js to generate realistic, unique test data on every run. This eliminates a common root cause of flaky tests: collisions from hardcoded data like duplicate usernames or emails.

```js
// Generates fresh data per test run
const user = DataGenerator.createUser();
// → { name: "Lena Hartmann", email: "lena.hartmann_7x2@example.com", ... }
```

#### 📐 `SchemaValidator.js` — Contract Testing

Uses Ajv to validate API responses against predefined JSON schemas. Catches breaking changes even when the HTTP status code is still `200 OK` — the most common silent regression in API development.

```js
// Validates shape, types, and required fields
SchemaValidator.validate(response.body, schemas.user);
```

---

## 🧪 Test Suite Breakdown

| Spec File | Category | What It Tests |
|---|---|---|
| `get.spec.js` | 📥 Retrieval | `200 OK`, field presence, response shape |
| `post.spec.js` | ➕ Creation | `201 Created`, full JSON schema validation |
| `put.spec.js` | ✏️ Modification | Resource updates, idempotency |
| `delete.spec.js` | 🗑️ Removal | Server acknowledgement, `204`/`200` handling |
| `chaining.spec.js` | 🔗 E2E Flow | Multi-step state: POST → GET → PUT → DELETE |
| `statusCodes.spec.js` | 🛡️ Robustness | Boundary/negative cases: `401`, `404`, `500` |
| `dataDriven.spec.js` | 🔁 Automation | Loops a JSON dataset to test multiple input permutations |
| `auth.spec.js` | 🔐 Security | Basic Auth, Bearer Tokens, token-based login (AuthN/AuthZ) |

### 🔗 End-to-End Chaining (`chaining.spec.js`)

This spec demonstrates a full resource lifecycle — a pattern often missed in basic frameworks:

```
📬 POST /users       →  capture { id }
📖 GET  /users/:id   →  assert data integrity
✏️  PUT  /users/:id   →  assert update
🗑️  DELETE /users/:id →  assert deletion
```

The `id` from the `POST` is stored in a shared state object and passed to each subsequent call, validating real-world API workflows.

---

## 🎯 Advanced SDET Patterns

### 🧩 Custom Fixtures (`testFixtures.js`)

Uses Playwright's `test.extend()` to automatically inject the `apiClient` instance into every test. Eliminates boilerplate setup/teardown code and follows modern framework conventions.

```js
// ❌ Before (boilerplate)
test('get user', async ({ request }) => {
  const client = new ApiClient(request);
  // ...
});

// ✅ After (clean fixture injection)
test('get user', async ({ apiClient }) => {
  // apiClient is ready to use immediately
});
```

### ⏱️ SLA / Performance Assertions

Every test can optionally assert response time thresholds to detect regression in API performance:

```js
expect(response.responseTime).toBeLessThan(500); // ms
```

### 📝 Automated Request Decorators

Logging and performance timing are handled globally within `ApiClient.js` — not scattered across individual tests. Every request automatically produces structured output:

```
📤 [POST] /users → 201 Created (143ms)
   Body:     { "name": "Lena Hartmann", "email": "..." }
   Response: { "id": 42, "name": "Lena Hartmann", ... }
```

---

## 📊 Framework Comparison

| Feature | Postman | Cypress | Selenium | ⚡ **Playwright** |
|---|---|---|---|---|
| Primary Use | Manual/GUI API testing | UI E2E + API | UI automation (legacy) | **UI E2E & API testing** |
| Languages | JS (sandboxed) | JS / TypeScript | Java, Python, C#, JS | **JS, TS, Java, Python, .NET** |
| API Testing | Excellent (GUI) | Good (`cy.request`) | Not native | **Built-in, superior** |
| Execution Speed | 🐢 Moderate | 🐇 Fast | 🐌 Slow | **🚀 Blazing fast** |
| Parallelism | Via Newman (complex) | Paid dashboard | Requires Grid | **✅ Native & free** |
| Setup Complexity | Fast (app/web) | Moderate | Complex | **✅ Fast (zero-config)** |
| Reporting | Basic | Moderate | None native | **📊 Rich HTML + Trace Viewer** |
| CI/CD Integration | Manual/Newman | Good | Complex | **✅ First-class** |

### 🏆 Why Playwright Wins for API Testing

- 🔒 **Isolated request contexts** allow parallel test runs without state leakage.
- 📘 **Native TypeScript support** with zero config.
- 🔍 **Trace Viewer** lets you replay full request/response history for failed tests.
- ⚡ **No browser required** for API-only tests — runs headlessly at full speed.

---

## 🌍 External APIs Used

| API | Purpose |
|---|---|
| 🌐 [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | Primary target for CRUD operation testing |
| 🔬 [httpbin.org](https://httpbin.org/) | Controlled status code and header inspection testing |

---

## ⚙️ CI/CD Integration

A GitHub Actions workflow is pre-configured and runs on every `push` and `pull_request`:

```yaml
# .github/workflows/playwright.yml
# ⚡ Trigger: push / pull_request to main
# 📋 Steps:
#   1. ⬇️  Checkout repository
#   2. 🟩  Set up Node.js
#   3. 📦  Install dependencies
#   4. 🧪  Run Playwright tests
#   5. 📤  Upload HTML report as artifact
```

📊 Test reports are automatically uploaded as a downloadable artifact after each run, viewable directly in the GitHub Actions UI.

---

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feature/your-feature`
3. 💾 Commit your changes: `git commit -m 'Add your feature'`
4. 📤 Push to the branch: `git push origin feature/your-feature`
5. 🔁 Open a pull request

---

