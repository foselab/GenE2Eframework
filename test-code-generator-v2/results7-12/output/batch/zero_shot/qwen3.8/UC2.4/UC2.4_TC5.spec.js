import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCitiesAndKpiAndVerifyChart } from './UC2.4_TC5.functions.js';

test.describe('UC2.4_TC5: Usabilità: selezione dei comuni e KPI tramite ricerca', () => {
  test('Usabilità: selezione dei comuni e KPI tramite ricerca', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");

    await searchCitiesAndKpiAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});