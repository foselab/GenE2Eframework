import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openSaveToolPage, verifyInterfaceElements } from './UC4_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

test("UC4_TC1 - Apertura modulo SAVE con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");

    await performValidLogin(page, null);
    await openSaveToolPage(page, reporter);
    await verifyInterfaceElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});