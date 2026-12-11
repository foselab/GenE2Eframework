import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_startDownload, step3_interruptDownload } from './UC3.4.1_TC5.functions.js';

test('UC3.4.1_TC5 - Download scheda censimento interrotto', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.1_TC5', 'Download scheda censimento interrotto');

  await step1_precondition(page, reporter);
  const download = await step2_startDownload(page, reporter);
  await step3_interruptDownload(page, reporter, download);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});