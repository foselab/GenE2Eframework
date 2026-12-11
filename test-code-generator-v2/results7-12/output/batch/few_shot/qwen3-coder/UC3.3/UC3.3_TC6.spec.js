import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { clickUploadButton, selectSpecialCharsFileName, proceedWithUpload } from './UC3.3_TC6.functions.js';

import { performValidLogin, navigateToCensusSheet } from '../UC3/UC3_TC1.functions.js';

test("UC3.3_TC6 - Caricamento scheda censimento con caratteri speciali nel nome del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC6", "Caricamento scheda censimento con caratteri speciali nel nome del file");

    await performValidLogin(page, reporter);
    await navigateToCensusSheet(page, reporter);
    await clickUploadButton(page, reporter);
    await selectSpecialCharsFileName(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});