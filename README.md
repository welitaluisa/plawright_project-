# plawright_project-

Playwright test project for the Testing 101 login flow.

## Setup

Install the project dependencies and Chromium:

```powershell
npm ci
npx playwright install chromium
```

Create the local credentials file from the example:

```powershell
Copy-Item Common\TestData.example.js Common\TestData.js
```

Update `Common/TestData.js` with the test account credentials. This local file is
excluded from Git; do not commit credentials.

Run the test:

```powershell
npm test
```
