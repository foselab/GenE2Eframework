import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectDownload, step3_verifyDownload } from './UC3.4.1_TC1.functions.js';

test('UC3.4.1_TC1 - Download scheda censimento con successo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.1_TC1', 'Download scheda censimento con successo');

  await step1_precondition(page, reporter);
  await step2_selectDownload(page, reporter);
  await step3_verifyDownload(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});