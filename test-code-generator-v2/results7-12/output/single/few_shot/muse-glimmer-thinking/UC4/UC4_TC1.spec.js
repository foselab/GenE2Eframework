import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, accessSaveModule, verifyInterfaceElements } from './UC4_TC1.functions.js';

test("UC4_TC1 - Apertura modulo SAVE con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");

    await performPrecondition(page, reporter);
    await accessSaveModule(page, reporter);
    await verifyInterfaceElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});