import { test, expect } from '@playwright/test';

import { interruptDownload, verifyInterruptedDownload } from './UC3.4.1_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.1_TC5: Download scheda censimento interrotto', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.1_TC5', 'Download scheda censimento interrotto');
  await interruptDownload(page, reporter);
  await verifyInterruptedDownload(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});