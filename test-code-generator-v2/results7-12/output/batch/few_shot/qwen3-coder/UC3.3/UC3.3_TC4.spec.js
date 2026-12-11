import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { clickUploadButton, leaveFileFieldEmpty, attemptUpload } from './UC3.3_TC4.functions.js';

import { performValidLogin, navigateToCensusSheet } from '../UC3/UC3_TC1.functions.js';

test("UC3.3_TC4 - Caricamento scheda censimento senza selezionare file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC4", "Caricamento scheda censimento senza selezionare file");

    await performValidLogin(page, reporter);
    await navigateToCensusSheet(page, reporter);
    await clickUploadButton(page, reporter);
    await leaveFileFieldEmpty(page, reporter);
    await attemptUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});