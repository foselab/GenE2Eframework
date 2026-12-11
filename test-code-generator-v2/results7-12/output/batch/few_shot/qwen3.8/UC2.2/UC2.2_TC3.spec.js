import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { enterInvalidParameters, attemptConfirmInvalidSearch } from './UC2.2_TC3.functions.js';

test("UC2.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC3", "Ricerca con parametri non validi");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await enterInvalidParameters(page, reporter);
    await attemptConfirmInvalidSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});