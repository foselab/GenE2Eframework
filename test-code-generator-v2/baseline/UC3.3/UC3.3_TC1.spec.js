import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSheet } from '../UC3/UC3_TC1.functions.js';

import { openUploadModal, uploadValidSheetFile, proceedWithUpload } from './UC3.3_TC1.functions.js';

test.describe('UC3.3_TC1: Caricamento scheda censimento con dati validi e formato supportato', () => {
  test('Caricamento scheda censimento con dati validi e formato supportato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await loginAndOpenCensusSheet(page, null);
    await openUploadModal(page, reporter);
    await uploadValidSheetFile(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});
