import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

import { downloadCensusSheet, waitForDownloadCompletion } from './UC3.4.1_TC1.functions.js';

test("UC3.4.1_TC1 - Download scheda censimento con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC1", "Download scheda censimento con successo");

    await navigateToCensusSheet(page, null);
    await downloadCensusSheet(page, reporter);
    await waitForDownloadCompletion(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});