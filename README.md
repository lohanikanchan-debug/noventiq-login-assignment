# Noventiq Login Automation Assignment

## Overview

This project automates the login functionality of the [Practice Test Automation Login Page](https://practicetestautomation.com/practice-test-login/) using **Playwright with TypeScript**.

The framework follows the **Page Object Model (POM)** design pattern and uses a custom Playwright fixture to improve reusability and maintainability.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- dotenv
- HTML Reporter

## Project Structure

```text
noventiq-login-assignment/
│
├── fixtures/
│   └── fixtures.ts
│
├── pages/
│   └── LoginPage.ts
│
├── test-data/
│   └── loginData.ts
│
├── tests/
│   └── login.spec.ts
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

### Folder Description

- **fixtures/** – Contains the custom Playwright fixture responsible for initializing the LoginPage object and navigating to the login page.
- **pages/** – Contains Page Object Model classes and locators for the login page.
- **test-data/** – Stores test credentials and expected messages.
- **tests/** – Contains automated functional test cases.

## Framework Design

### 1. Page Object Model (POM)

The `LoginPage.ts` class encapsulates page locators and reusable actions such as:

- Navigating to the login page.
- Entering username and password.
- Clicking the login button.

This keeps test scripts clean and separates test logic from page interactions.

### 2. Custom Fixture

A custom fixture is implemented in `fixtures.ts` using Playwright's `base.extend()`.

It automatically:

- Creates the LoginPage object.
- Navigates to the login page before each test.
- Makes the LoginPage object available to test cases.

This avoids repeated page-object initialization and setup code.

### 3. Test Data Management

Test credentials and expected messages are maintained separately in `loginData.ts`.

This helps avoid duplication and makes test data easier to maintain.

### 4. Environment Configuration

The base URL is configured through an environment variable in `.env`.

Example:

```env
TEST_BASE_URL=https://practicetestautomation.com
```

The `.env` file is excluded from Git using `.gitignore`.

## Test Coverage

A total of **10 functional test cases** are implemented: 5 positive and 5 negative.

### Positive Test Cases

1. Verify login with valid credentials.
2. Verify URL after successful login.
3. Verify successful login message.
4. Verify Logout button visibility after login.
5. Verify logout functionality.

### Negative Test Cases

1. Verify login with an incorrect username.
2. Verify login with an incorrect password.
3. Verify login with an incorrect username and password.
4. Verify login with a blank username.
5. Verify login with a blank password.

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Visual Studio Code (or any preferred code editor)

## Installation and Setup

**Step 1: Clone the repository**

```bash
git clone https://github.com/lohanikanchan-debug/noventiq-login-assignment.git
```

**Step 2: Navigate to the project directory**

```bash
cd noventiq-login-assignment
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Install Playwright browsers**

```bash
npx playwright install
```

**Step 5: Configure environment variables**

Create a `.env` file in the project root:

```env
TEST_BASE_URL=https://practicetestautomation.com
```

## Running Tests

**Run all tests on Chromium**

```bash
npx playwright test --project=chromium
```

**Run tests in headed mode**

```bash
npx playwright test --project=chromium --headed
```

**Run a specific test file**

```bash
npx playwright test tests/login.spec.ts --project=chromium
```

## Test Reports

The project uses Playwright's HTML reporter.

After execution, generate and open the report using:

```bash
npx playwright show-report
```

The report provides test execution results, including passed and failed test cases.

## Key Highlights

- Page Object Model implementation.
- Custom Playwright fixture.
- Reusable login method.
- Centralized test data management.
- Environment-based base URL configuration.
- Positive and negative functional test coverage.
- Playwright auto-retrying assertions.
- HTML test reporting.

## Author

Created as part of the Noventiq Login Automation Assignment.