# Playwright Test Automation Framework

This project contains automated tests for the OrangeHRM application using Playwright and TypeScript.

## Test Structure

### Tags

Tests are organized using tags for better categorization and selective execution:

- `@pim` - PIM (Personal Information Management) related tests
- `@employee` - Employee management tests
- `@creation` - Employee creation tests
- `@deletion` - Employee deletion tests
- `@search` - Search functionality tests

### Test Files

- `tests/PIPPageTest.spec.ts` - PIM employee management tests
- `tests/LoginPageTest.spec.ts` - Login functionality tests
- `tests/example.spec.ts` - Example tests

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests with specific tags
```bash
# Run all PIM tests
npx playwright test --grep "@pim"

# Run only employee creation tests
npx playwright test --grep "@creation"

# Run only employee deletion tests
npx playwright test --grep "@deletion"

# Run tests with multiple tags (creation or search)
npx playwright test --grep "@creation|@search"

# Run tests for specific browser
npx playwright test --grep "@pim" --project chromium
```

### Run specific test file
```bash
npx playwright test tests/PIPPageTest.spec.ts
```

### Run tests in headed mode (visible browser)
```bash
npx playwright test --headed
```

### Run tests with debugging
```bash
npx playwright test --debug
```

### Generate and view test report
```bash
npx playwright show-report
```

## Configuration

Test data and credentials are stored in `config/config.ts`:
- `credentials` - Login credentials
- `employeeTestData` - Test data for employee creation

## Project Structure

```
├── config/                 # Configuration files
│   └── config.ts          # Test data and credentials
├── pages/                 # Page Object Model classes
│   ├── BasePage.ts       # Base page class
│   ├── LoginPage.ts      # Login page methods
│   ├── PIPPage.ts        # PIM page methods
│   └── PageManager.ts    # Page manager
├── tests/                 # Test files
│   ├── PIPPageTest.spec.ts    # PIM tests
│   ├── LoginPageTest.spec.ts  # Login tests
│   └── example.spec.ts        # Example tests
├── playwright-report/     # Test reports
├── test-results/          # Test results and screenshots
└── playwright.config.ts   # Playwright configuration
```

## Browser Support

Tests run on:
- Chromium
- Firefox
- WebKit (Safari)

## Authentication

The project uses Playwright's authentication feature with saved session state for faster test execution.