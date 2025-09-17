# E-commerce Test Project

This project contains end-to-end tests for an e-commerce application using Playwright.

## Environment Setup

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update the `.env` file with your credentials and configuration:
```env
# GitHub Authentication
GITHUB_TOKEN=your_token_here

# API Configuration
API_BASE_URL=https://api.github.com

# Test Configuration
HEADLESS=true
BROWSER=chromium
```

Never commit the `.env` file to version control. The `.env.example` file serves as a template for the required environment variables.

### Environment Variables

- `GITHUB_TOKEN`: Your GitHub Personal Access Token
- `API_BASE_URL`: Base URL for API requests
- `HEADLESS`: Set to 'true' for headless browser testing, 'false' for headed
- `BROWSER`: Default browser for testing (chromium, firefox, or webkit)

## Running Tests

Run all tests:
```bash
npx playwright test
```

Run specific test file:
```bash
npx playwright test tests/ecommerce.spec.js
```

Run tests in headed mode:
```bash
npx playwright test --headed
```

## Security Best Practices

1. Never commit sensitive data to version control
2. Use environment variables for sensitive information
3. Rotate tokens periodically
4. Use minimum required permissions for tokens
5. Keep `.env` file secure and local