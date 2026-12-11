import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performInvalidLogin, getErrorMessage } from './UC1_TC2.functions.js';

const reporter = new TestResultReporter();
reporter.setBrowserName(browserName);
reporter.setTestCase("UC1_TC2", "Login con credenziali errate");

test('UC1_TC2 - Login con credenziali errate', async ({ page }, { browserName }) => {
  await performInvalidLogin(page, reporter);
  
  const errorMessage = await getErrorMessage(page, reporter);
  expect(errorMessage).not.toBe('');
  
  reporter.onTestEnd(test, { status: "passed" });
});