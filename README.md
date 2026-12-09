# Noventiq Login Automation Assignment

This project contains automated login test cases using Playwright with TypeScript.

## Prerequisites
- Node.js
- npm

## Installation
```bash
npm install
npx playwright install
```

## Configuration
Create a `.env` file in the project root:

```env
TEST_BASE_URL=https://practicetestautomation.com
```

## Run Tests

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --project=chromium --headed
```

## View HTML Report

```bash
npx playwright show-report
```
