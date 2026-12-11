import { test } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openNavbarMenu, selectLanguageWithSpecialChars, verifyDefaultLanguage } from './UC5_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test("UC5_TC5 - Selezione lingua con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC5", "Selezione lingua con caratteri speciali");

    await loginWithValidCredentials(page, null);
    await openNavbarMenu(page, reporter);
    await selectLanguageWithSpecialChars(page, reporter);
    await verifyDefaultLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});