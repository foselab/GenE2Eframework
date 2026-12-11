import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openSaveModule, verifySaveModuleInterface } from './UC4_TC1.functions.js';

test("UC4_TC1 - Apertura modulo SAVE con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");

    await openSaveModule(page, reporter);
    await verifySaveModuleInterface(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});