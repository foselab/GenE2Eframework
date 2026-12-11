import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithManyParameters } from './UC3.2_TC4.functions.js';

test.describe('UC3.2_TC4: Ricerca con molti parametri', () => {
  test('Ricerca con molti parametri', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC4", "Ricerca con molti parametri");

    await searchWithManyParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});