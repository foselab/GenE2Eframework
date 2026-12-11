import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

import { clickUserIconStep, selectItalianLanguageStep, verifyItalianPortal } from './UC5_TC1.functions.js';

test("UC5_TC1 - Selezione lingua italiana", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

    await insertCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);

    await clickUserIconStep(page, reporter);
    await selectItalianLanguageStep(page, reporter);
    await verifyItalianPortal(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});