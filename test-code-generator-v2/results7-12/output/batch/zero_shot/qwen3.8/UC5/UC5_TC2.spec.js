import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectEnglishLanguage } from './UC5_TC2.functions.js';

test.describe('UC5_TC2: Selezione lingua inglese', () => {
  test('Selezione lingua inglese', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");

    await selectEnglishLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});