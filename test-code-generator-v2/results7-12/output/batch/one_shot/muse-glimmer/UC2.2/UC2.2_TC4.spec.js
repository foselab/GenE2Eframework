import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, selectMultipleComuni, confirmSearchMultiple } from './UC2.2_TC4.functions.js';

test("UC2.2_TC4 - Ricerca con selezione multipla di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC4", "Ricerca con selezione multipla di comuni");
    await preconditionUC2(page, reporter);
    await selectMultipleComuni(page, reporter);
    await confirmSearchMultiple(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});