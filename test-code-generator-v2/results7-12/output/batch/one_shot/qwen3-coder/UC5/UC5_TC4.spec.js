import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, clickUserIcon, selectAndReSelectLanguage, verifyLanguagePersistence } from './UC5_TC4.functions.js';

test("UC5_TC4 - Cambio lingua ripetuto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC4", "Cambio lingua ripetuto");

    await performValidLogin(page, reporter);
    await clickUserIcon(page, reporter);
    await selectAndReSelectLanguage(page, reporter);
    await verifyLanguagePersistence(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});