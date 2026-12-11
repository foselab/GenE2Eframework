import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithInvalidParameters } from './UC3.2_TC3.functions.js';

test.describe('UC3.2_TC3: Ricerca con parametri non validi', () => {
  test('Ricerca con parametri non validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");

    await searchWithInvalidParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});