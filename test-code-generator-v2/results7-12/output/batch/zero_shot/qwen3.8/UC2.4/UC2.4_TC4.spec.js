import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectMaxCitiesAndKpiAndVerifyChart } from './UC2.4_TC4.functions.js';

test.describe('UC2.4_TC4: Boundary test: selezione del massimo numero di comuni consentito', () => {
  test('Boundary test: selezione del massimo numero di comuni consentito', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC4", "Boundary test: selezione del massimo numero di comuni consentito");

    await selectMaxCitiesAndKpiAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});