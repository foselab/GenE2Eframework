import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithMaxParams } from './UC2.2_TC5.functions.js';

test.describe('UC2.2_TC5: Boundary test: ricerca con il massimo numero di parametri', () => {
  test('Boundary test: ricerca con il massimo numero di parametri', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC5", "Boundary test: ricerca con il massimo numero di parametri");

    await searchWithMaxParams(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});