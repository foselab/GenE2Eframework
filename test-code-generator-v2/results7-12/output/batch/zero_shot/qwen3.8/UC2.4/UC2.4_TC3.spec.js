import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectCitiesAndInvalidKpiAndVerifyError } from './UC2.4_TC3.functions.js';

test.describe('UC2.4_TC3: Selezione di KPI non valido per benchmarking', () => {
  test('Selezione di KPI non valido per benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC3", "Selezione di KPI non valido per benchmarking");

    await selectCitiesAndInvalidKpiAndVerifyError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});