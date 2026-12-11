import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_clickUploadButton, step3_selectValidFile, step4_proceedUpload } from './UC3.3_TC1.functions.js';

test('UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.3_TC1', 'Caricamento scheda censimento con dati validi e formato supportato');

  await step1_precondition(page, reporter);
  await step2_clickUploadButton(page, reporter);
  await step3_selectValidFile(page, reporter);
  await step4_proceedUpload(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});