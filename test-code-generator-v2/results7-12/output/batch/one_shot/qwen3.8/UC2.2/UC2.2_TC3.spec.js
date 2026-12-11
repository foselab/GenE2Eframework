import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterInvalidParameters, attemptConfirmSearch } from './UC2.2_TC3.functions.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

test("UC2.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC3", "Ricerca con parametri non validi");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await enterInvalidParameters(page, reporter);
    await attemptConfirmSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});