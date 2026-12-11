import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectLongNameSheet, step3_download } from './UC3.4.1_TC3.functions.js';

test('UC3.4.1_TC3 - Download scheda censimento con nome file lungo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.1_TC3', 'Download scheda censimento con nome file lungo');

  await step1_precondition(page, reporter);
  await step2_selectLongNameSheet(page, reporter);
  await step3_download(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});