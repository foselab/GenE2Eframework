import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessCensusWithoutData, verifyNoDataMessage } from './UC3.1_TC2.functions.js';

test("UC3.1_TC2 - Visualizzazione schede censimento con nessun dato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC2", "Visualizzazione schede censimento con nessun dato");
    await preconditionUC3(page, reporter);
    await accessCensusWithoutData(page, reporter);
    await verifyNoDataMessage(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});