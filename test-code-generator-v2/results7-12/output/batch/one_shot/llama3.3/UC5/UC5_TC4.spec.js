import { test } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openNavbarMenu, selectLanguageAndReload, verifyLanguagePersistence } from './UC5_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test("UC5_TC4 - Cambio lingua ripetuto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC4", "Cambio lingua ripetuto");

    await loginWithValidCredentials(page, null);
    await openNavbarMenu(page, reporter);
    await selectLanguageAndReload(page, reporter);
    await verifyLanguagePersistence(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});