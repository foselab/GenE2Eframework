import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePrecondition, clickUploadButton, selectValidFile, proceedUpload } from './UC3.3_TC1.functions.js';

test('UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.3_TC1', 'Caricamento scheda censimento con dati validi e formato supportato');

  await ensurePrecondition(page, reporter);
  await clickUploadButton(page, reporter);
  await selectValidFile(page, reporter);
  await proceedUpload(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});