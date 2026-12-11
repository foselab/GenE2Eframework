import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMultipleCitiesForInvalidKPI, selectInvalidKPI, attemptConfirmInvalidKPI } from './UC2.4_TC3.functions.js';

test("UC2.4_TC3 - Selezione di KPI non valido per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC3", "Selezione di KPI non valido per benchmarking");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await selectMultipleCitiesForInvalidKPI(page, reporter);
    await selectInvalidKPI(page, reporter);
    await attemptConfirmInvalidKPI(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});