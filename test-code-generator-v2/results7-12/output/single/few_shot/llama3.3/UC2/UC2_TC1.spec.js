import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials, openDashboard } from './UC2_TC1.functions.js';

import { loginWithValidCredentials as login } from '../UC1/UC1_TC1.functions.js';

test("UC2_TC1 - Apertura della dashboard con utente autorizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");

    await login(page, null);
    await loginWithValidCredentials(page, reporter);
    await openDashboard(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});