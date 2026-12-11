import { test } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openNavbarMenu, selectUnsupportedLanguage, verifyDefaultLanguage } from './UC5_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test("UC5_TC3 - Selezione lingua non supportata", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC3", "Selezione lingua non supportata");

    await loginWithValidCredentials(page, null);
    await openNavbarMenu(page, reporter);
    await selectUnsupportedLanguage(page, reporter);
    await verifyDefaultLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});