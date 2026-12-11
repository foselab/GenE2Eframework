import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { repeatedLanguageChange } from './UC5_TC4.functions.js';

test.describe('UC5_TC4: Cambio lingua ripetuto', () => {
  test('Cambio lingua ripetuto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC4", "Cambio lingua ripetuto");

    await repeatedLanguageChange(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});