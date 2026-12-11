import { test } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openNavbarMenu, selectItalianLanguage, verifyItalianLanguage } from './UC5_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test("UC5_TC1 - Selezione lingua italiana", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

    await loginWithValidCredentials(page, null);
    await openNavbarMenu(page, reporter);
    await selectItalianLanguage(page, reporter);
    await verifyItalianLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});