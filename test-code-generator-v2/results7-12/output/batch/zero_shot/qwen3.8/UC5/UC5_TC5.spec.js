import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectLanguageWithSpecialCharacters } from './UC5_TC5.functions.js';

test.describe('UC5_TC5: Selezione lingua con caratteri speciali', () => {
  test('Selezione lingua con caratteri speciali', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC5", "Selezione lingua con caratteri speciali");

    await selectLanguageWithSpecialCharacters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});