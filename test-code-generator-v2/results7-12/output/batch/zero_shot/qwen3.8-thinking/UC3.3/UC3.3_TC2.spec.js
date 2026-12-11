import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_clickUploadButton, step3_selectUnsupportedFile, step4_attemptUpload } from './UC3.3_TC2.functions.js';

test('UC3.3_TC2 - Caricamento scheda censimento con formato non supportato', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.3_TC2', 'Caricamento scheda censimento con formato non supportato');

  await step1_precondition(page, reporter);
  await step2_clickUploadButton(page, reporter);
  await step3_selectUnsupportedFile(page, reporter);
  await step4_attemptUpload(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});