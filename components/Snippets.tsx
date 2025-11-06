"use client";

import { CodeBlock } from './CodeBlock';

const ASSERTIONS = `// Locators
const loginButton = page.getByRole('button', { name: 'Login' });
const emailField = page.getByLabel('Email');
const nthItem = page.locator('.item').nth(2);

// Expectations
await expect(page).toHaveURL(/dashboard/);
await expect(loginButton).toBeVisible();
await expect(emailField).toHaveValue('user@example.com');
await expect(page.getByTestId('toast-success')).toContainText('Saved');
`;

const SETUP = `// Install
//   npm i -D @playwright/test
//   npx playwright install

// Run
//   npx playwright test
//   npx playwright test --ui

// Test template
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // runs before every test
});

test('my test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
`;

export function Snippets() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div>
        <div className="badge"><strong>Cheat sheet</strong> ? Locators & Expectations</div>
        <div style={{ height: 6 }} />
        <CodeBlock code={ASSERTIONS} />
      </div>
      <div>
        <div className="badge"><strong>Setup</strong> ? Install & Run</div>
        <div style={{ height: 6 }} />
        <CodeBlock code={SETUP} />
      </div>
    </div>
  );
}
