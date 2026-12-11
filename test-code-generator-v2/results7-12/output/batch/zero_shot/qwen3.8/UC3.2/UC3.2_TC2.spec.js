import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithoutParameters } from './UC3.2_TC2.functions.js';

test.describe('UC3.2_TC2: Ricerca senza parametri', () => {
  test('Ricerca senza parametri', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC2", "Ricerca senza parametri");

    await searchWithoutParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});