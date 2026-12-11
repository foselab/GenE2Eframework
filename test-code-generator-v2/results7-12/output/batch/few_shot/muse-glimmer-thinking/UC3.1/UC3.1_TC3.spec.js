import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessSection, orderMultipleColumns } from './UC3.1_TC3.functions.js';

test("UC3.1_TC3 - Visualizzazione schede censimento con ordinamento su più colonne", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC3", "Visualizzazione schede censimento con ordinamento su più colonne");
    await preconditionUC3(page, reporter);
    await accessSection(page, reporter);
    await orderMultipleColumns(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});