import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboard, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

import { openUploadModal, selectValidFile, proceedUpload } from './UC3.3_TC1.functions.js';

test("UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await loginAndOpenDashboard(page, null);
    await selectCensusSheetMenu(page, null);
    await openUploadModal(page, reporter);
    await selectValidFile(page, reporter);
    await proceedUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});