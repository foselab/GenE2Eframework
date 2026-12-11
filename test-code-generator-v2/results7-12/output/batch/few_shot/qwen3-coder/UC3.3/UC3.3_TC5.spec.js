import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { clickUploadButton, selectLongFileName, proceedWithUpload } from './UC3.3_TC5.functions.js';

import { performValidLogin, navigateToCensusSheet } from '../UC3/UC3_TC1.functions.js';

test("UC3.3_TC5 - Caricamento scheda censimento con nome file troppo lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC5", "Caricamento scheda censimento con nome file troppo lungo");

    await performValidLogin(page, reporter);
    await navigateToCensusSheet(page, reporter);
    await clickUploadButton(page, reporter);
    await selectLongFileName(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});