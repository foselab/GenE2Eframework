import { test, expect } from '@playwright/test';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { clickUploadButton, uploadValidSheet, proceedToUpload } from './UC3.3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.3_TC1: Caricamento scheda censimento con dati validi e formato supportato', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

  await openCensusSheetPage(page, reporter);
  await clickUploadButton(page, reporter);
  await uploadValidSheet(page, reporter);
  await proceedToUpload(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});