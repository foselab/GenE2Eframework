import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectSingleCity, selectKPIWithSingleCity, attemptConfirmAndVerifyError } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await selectSingleCity(page, reporter);
    await selectKPIWithSingleCity(page, reporter);
    await attemptConfirmAndVerifyError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});