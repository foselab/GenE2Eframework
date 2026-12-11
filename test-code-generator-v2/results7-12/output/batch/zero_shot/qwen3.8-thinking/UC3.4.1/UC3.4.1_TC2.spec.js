import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_accessDownloadWithoutSelection, step3_tryDownloadWithoutSelection } from './UC3.4.1_TC2.functions.js';

test('UC3.4.1_TC2 - Download scheda censimento senza selezionare il file', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.1_TC2', 'Download scheda censimento senza selezionare il file');

  await step1_precondition(page, reporter);
  await step2_accessDownloadWithoutSelection(page, reporter);
  await step3_tryDownloadWithoutSelection(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});