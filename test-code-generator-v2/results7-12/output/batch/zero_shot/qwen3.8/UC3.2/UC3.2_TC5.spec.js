import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithSpecialCharacters } from './UC3.2_TC5.functions.js';

test.describe('UC3.2_TC5: Ricerca con caratteri speciali', () => {
  test('Ricerca con caratteri speciali', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC5", "Ricerca con caratteri speciali");

    await searchWithSpecialCharacters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});