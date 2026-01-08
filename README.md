# 🚀 DataTroops WebSocket Testing POC

[![Playwright](https://img.shields.io/badge/Playwright-1.40%2B-blueviolet?style=for-the-badge&logo=playwright)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)

## 📋 Overview

This repository contains a **Proof of Concept (POC)** for automated WebSocket API testing using **Playwright** and **TypeScript**. It demonstrates a robust framework for validating real-time data streams, handling asynchronous events, and enforcing schema compliance in a test automation environment.

Developed for **DataTroops**, this solution serves as a reference architecture for testing WebSocket-based applications.

## 🌟 Key Features

- **WebSocket Interception**: Leverages Playwright's `page.on('websocket')` to capture and inspect full-duplex communication.
- **Schema Validation**: Implements runtime type checking to ensure payload integrity (e.g., correct data types, required fields).
- **Negative Testing**: Automatically detects and reports malformed messages injected by the mock server.
- **Live Monitoring**: Provides real-time console telemetry with configurable log levels (DEBUG, INFO, ERROR).
- **Mock Server**: Includes a built-in `ws` server that simulates realistic traffic patterns, including valid heartbeats and intermittent data corruption.

## 🏗 Architecture

The framework consists of a Playwright test client acting as a WebSocket consumer and a Node.js-based mock server.

```mermaid
sequenceDiagram
    participant Test as Playwright Test (Client)
    participant Server as WebSocket Server (Port 8080)

    Note over Server: Server Started
    Test->>Server: Connect (ws://localhost:8080)

    loop Every 1 Second
        Server-->>Test: Push JSON Event

        alt Valid Payload
            Test->>Test: Validate Schema (Pass)
            Test->>Test: Log Success
        else Malformed Payload
            Test->>Test: Validate Schema (Fail)
            Test->>Test: Capture Error Details
        end
    end
```

## 📊 Test Data & Patterns

The mock server is programmed to emit a deterministic sequence of messages to verify the test script's validation logic.

**Pattern:** `3 Valid Messages` -> `1 Invalid Message`

### 1. Valid Message Contract

Expected schema for a standard heartbeat message:

```json
{
    "id": 1,
    "timestamp": "2026-01-06T05:52:44.484Z",
    "type": "heartbeat",
    "data": "Message number 1"
}
```

- **id**: `number` (Sequential)
- **timestamp**: `string` (ISO 8601)
- **type**: `string` (Fixed: "heartbeat")
- **data**: `string`

### 2. Malformed Message (Negative Test)

Every 4th message intentionally violates the schema to test error handling.

- **Violation**: The `id` field is sent as a `string` instead of a `number`.

```json
{
    "id": "one", // ❌ INVALID TYPE (Expected: number)
    "timestamp": "2026-01-06T05:52:47.484Z",
    "type": "heartbeat",
    "data": "Message number 4"
}
```

## 🛠 Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **npm**: v9 or higher

### Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd playwright-websocket-automation
    ```

2.  **Configure Environment**

    ```bash
    cp .env.example .env
    ```

3.  **Install dependencies**

    ```bash
    npm i
    ```

4.  **Install Playwright Browsers**
    ```bash
    npx playwright install --with-deps
    ```

## Project Structure

```
playwright-websocket-automation/
├── src/
│   ├── server.ts              # Server entry point
│   ├── config.ts              # Environment configuration
│   ├── logger.ts              # Logging utility
│   └── utils/
│       ├── messageGenerator.ts # Mock data generation logic
│       └── wsValidator.ts     # Zod schemas and validation
├── tests/
│   └── websocket.spec.ts      # Playwright test suite
├── playwright.config.ts       # Playwright configuration
├── .env.example               # Template for environment variables
├── package.json
└── README.md
```

## 🚀 Usage

### Executing Tests

The project includes a unified script that starts the mock server and runs the Playwright suite.

```bash
npm test
```

_This command runs `npx playwright test` under the hood._

### Configuration & Logging

Logging verbosity is controlled via the `Logger` class in `tests/websocket.spec.ts`. This allows developers to toggle between high-level summaries and detailed payload inspection.

| Log Level        | Use Case                                              |
| ---------------- | ----------------------------------------------------- |
| `LogLevel.ERROR` | CI/CD pipelines where only failures matter.           |
| `LogLevel.WARN`  | Identifying potential issues without clutter.         |
| `LogLevel.INFO`  | Standard test runs; shows periodic summaries.         |
| `LogLevel.DEBUG` | **Development & Debugging**; logs full JSON payloads. |

**To change log level:**

```typescript
// tests/websocket.spec.ts
const logger = new Logger('Test', LogLevel.INFO);
```

## 🔍 Validation Logic

The validator (`src/utils/wsValidator.ts`) performs strict type checking.

| Field       | Expected Type | Validation Rule            |
| ----------- | ------------- | -------------------------- |
| `id`        | `number`      | Must be a numeric integer. |
| `timestamp` | `string`      | Must be present.           |
| `type`      | `string`      | Must be present.           |
| `data`      | `string`      | Must be present.           |

_Any message failing these rules is flagged as a validation error and logged for review._

## 🤝 Contributing

We welcome contributions to improve this framework.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/NewValidation`)
3.  Commit your Changes (`git commit -m 'Add timestamp validation'`)
4.  Push to the Branch (`git push origin feature/NewValidation`)
5.  Open a Pull Request

## 📄 License

Distributed under the ISC License.

## 👨‍💻 Author

**DataTroops** - _Excellence in Test Automation_
