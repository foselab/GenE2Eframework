import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { clickUploadButton, selectValidFile, proceedWithUpload } from './UC3.3_TC1.functions.js';

import { performValidLogin, navigateToCensusSheet } from '../UC3/UC3_TC1.functions.js';

test("UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await performValidLogin(page, reporter);
    await navigateToCensusSheet(page, reporter);
    await clickUploadButton(page, reporter);
    await selectValidFile(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});