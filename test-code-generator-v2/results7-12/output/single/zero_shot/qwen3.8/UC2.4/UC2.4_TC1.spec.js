import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { selectCities, selectKPI, confirmAndVerifyChart } from './UC2.4_TC1.functions.js';

test.describe('UC2.4_TC1: Selezione di comuni e KPI validi per benchmarking', () => {
  test('Selezione di comuni e KPI validi per benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");

    await performLogin(page, reporter);

    await selectCities(page, reporter);

    await selectKPI(page, reporter);

    await confirmAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});