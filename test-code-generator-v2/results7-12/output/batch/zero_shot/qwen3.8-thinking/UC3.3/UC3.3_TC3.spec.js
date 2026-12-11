import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_clickUploadButton, step3_selectLargeFile, step4_attemptUpload } from './UC3.3_TC3.functions.js';

test('UC3.3_TC3 - Caricamento scheda censimento con dimensione file eccessiva', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.3_TC3', 'Caricamento scheda censimento con dimensione file eccessiva');

  await step1_precondition(page, reporter);
  await step2_clickUploadButton(page, reporter);
  await step3_selectLargeFile(page, reporter);
  await step4_attemptUpload(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});