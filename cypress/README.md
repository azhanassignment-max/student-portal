# Cypress tests - Doon University Student Portal

This folder adds browser-based functional tests for the PHP SIS. The original PHP application files are not changed.

## 1. Prerequisites

- Windows with XAMPP (Apache and MySQL running)
- Project folder placed at `C:\xampp\htdocs\student-portal`
- Node.js and npm installed
- A test database / test environment is strongly recommended

The Cypress base URL is `http://localhost/student-portal` in `cypress.config.js`.

## 2. Install and run

Open a terminal in the `student-portal` project folder:

```bash
npm install
npx cypress open
```

Choose **E2E Testing**, then Chrome, and select a spec under `cypress/e2e`.

Run all specs headlessly:

```bash
npm test
```

## 3. Optional valid-login tests

The successful student/staff login tests and admin-management tests need existing test accounts. Supply credentials through environment variables; do not put real passwords in source files.

PowerShell example:

```powershell
$env:CYPRESS_STUDENT_PHONE="TEST_STUDENT_PHONE"
$env:CYPRESS_STUDENT_PASSWORD="TEST_STUDENT_PASSWORD"
$env:CYPRESS_STAFF_USERNAME="TEST_STAFF_USERNAME"
$env:CYPRESS_STAFF_PASSWORD="TEST_STAFF_PASSWORD"
npx cypress run
```

Without these variables, Cypress skips only the tests that require valid accounts. Invalid-login and form-validation tests still run.

## 4. Test coverage

| Spec | Proposal test cases | Coverage included |
|---|---|---|
| `student_login.cy.js` | TU01-TU02 | Required fields, unknown phone, wrong password, optional valid login |
| `admission_form.cy.js` | TU03-TU19 | Field presence/types, required validation, percentages, passing year, sibling conditional fields |
| `staff_login.cy.js` | TU20-TU21 | Required fields, invalid credentials, optional valid login |
| `staff_registration.cy.js` | TU22-TU25 | Required fields, short password, mismatched confirmation |
| `admin_management.cy.js` | TU26-TU27 | Search UI, no-results message; requires staff credentials |

## 5. Important limitations

- The supplied proposal and current PHP source do not match perfectly. The live code uses a **student phone number** for student login and a **staff username** for staff login. Tests follow the actual source code.
- The admission form uses native `required` attributes, but the supplied code does not define min/max validation for percentage fields. The tests therefore check the current behaviour rather than assuming a 0-100 rule exists.
- Full application submission and successful staff registration are not run automatically because they create persistent database records.
- Admin status/remarks editing needs a known test student record. Do not run destructive tests against production data.
- These are functional UI tests, not performance, security, or compatibility tests.

## 6. Evidence

Cypress saves screenshots on test failure. Video recording is enabled in `cypress.config.js` for `cypress run`. Keep screenshots, videos, terminal output, and the test scripts as appendices in the software testing report.
