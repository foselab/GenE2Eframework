import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithInvalidParams } from './UC2.2_TC3.functions.js';

test.describe('UC2.2_TC3: Ricerca con parametri non validi', () => {
  test('Ricerca con parametri non validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC3", "Ricerca con parametri non validi");

    await searchWithInvalidParams(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});