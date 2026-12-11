import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectSpecialCharSheet, step3_download } from './UC3.4.1_TC4.functions.js';

test('UC3.4.1_TC4 - Download scheda censimento con caratteri speciali nel nome', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.1_TC4', 'Download scheda censimento con caratteri speciali nel nome');

  await step1_precondition(page, reporter);
  await step2_selectSpecialCharSheet(page, reporter);
  await step3_download(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});