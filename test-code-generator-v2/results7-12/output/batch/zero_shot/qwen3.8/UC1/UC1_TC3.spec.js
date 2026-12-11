import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performFirstAccessPasswordChange } from './UC1_TC3.functions.js';

test.describe('UC1_TC3: Cambio della prima password di accesso', () => {
  test('Cambio della prima password di accesso', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC3", "Cambio della prima password di accesso");

    await performFirstAccessPasswordChange(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});