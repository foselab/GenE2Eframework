import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToDashboard, checkHomePageIsVisible } from './UC2_TC1.functions.js';

test("UC2_TC1 - Apertura della dashboard con utente autorizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");

    await performValidLogin(page, null);
    await checkHomePageIsVisible(page, reporter);
    await navigateToDashboard(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});