import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, accessDownloadWithoutSelection, attemptDownloadWithoutSelection } from './UC3.4.1_TC2.functions.js';

test("UC3.4.1_TC2 - Download scheda censimento senza selezionare il file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC2", "Download scheda censimento senza selezionare il file");
    await setupPrecondition(page, reporter);
    await accessDownloadWithoutSelection(page, reporter);
    await attemptDownloadWithoutSelection(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});