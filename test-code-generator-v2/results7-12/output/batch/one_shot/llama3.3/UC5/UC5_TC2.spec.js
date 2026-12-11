import { test } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openNavbarMenu, selectEnglishLanguage, verifyEnglishLanguage } from './UC5_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test("UC5_TC2 - Selezione lingua inglese", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");

    await loginWithValidCredentials(page, null);
    await openNavbarMenu(page, reporter);
    await selectEnglishLanguage(page, reporter);
    await verifyEnglishLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});