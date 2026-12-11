import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectMultipleForDeletion, confirmMultipleDeletion } from './UC3.4.2_TC4.functions.js';

test("UC3.4.2_TC4 - Boundary test: eliminazione di più schede contemporaneamente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC4", "Boundary test: eliminazione di più schede contemporaneamente");
    await preconditionUC3(page, null);
    await selectMultipleForDeletion(page, reporter);
    await confirmMultipleDeletion(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});