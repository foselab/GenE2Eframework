import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

import { leaveComuneEmpty, attemptSearchWithoutComune } from './UC2.2_TC2.functions.js';

test("UC2.2_TC2 - Ricerca senza selezionare il comune", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC2", "Ricerca senza selezionare il comune");

    await performValidLogin(page, reporter);
    await navigateToDashboard(page, reporter);
    await leaveComuneEmpty(page, reporter);
    await attemptSearchWithoutComune(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});