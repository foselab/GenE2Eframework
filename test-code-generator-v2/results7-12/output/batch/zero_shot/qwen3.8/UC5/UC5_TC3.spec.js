import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectUnsupportedLanguage } from './UC5_TC3.functions.js';

test.describe('UC5_TC3: Selezione lingua non supportata', () => {
  test('Selezione lingua non supportata', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC3", "Selezione lingua non supportata");

    await selectUnsupportedLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});