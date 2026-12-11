import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

import { enterInvalidParameters, attemptSearchWithInvalidParameters } from './UC2.2_TC3.functions.js';

test("UC2.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC3", "Ricerca con parametri non validi");

    await performValidLogin(page, reporter);
    await navigateToDashboard(page, reporter);
    await enterInvalidParameters(page, reporter);
    await attemptSearchWithInvalidParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});