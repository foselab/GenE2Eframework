import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_loggedInAndOnDashboard,
  step1_selectCities,
  step2_selectKPI,
  step3_confirmAndVerifyChart
} from './UC2.4_TC1.functions.js';

test.describe('UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking', () => {
  test('Selezione di comuni e KPI validi per benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.4_TC1', 'Selezione di comuni e KPI validi per benchmarking');

    await precondition_loggedInAndOnDashboard(page, reporter);
    await step1_selectCities(page, reporter);
    await step2_selectKPI(page, reporter);
    await step3_confirmAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});