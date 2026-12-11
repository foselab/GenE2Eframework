import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectMultipleCities, selectValidKPI, confirmRequestAndVerifyChart } from './UC2.4_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

test("UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");

    await performValidLogin(page, null);
    await navigateToDashboard(page, null);
    await selectMultipleCities(page, reporter);
    await selectValidKPI(page, reporter);
    await confirmRequestAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});