import { test, expect } from '@playwright/test';

import { downloadCensusSheetWithSpecialChars, verifyDownloadWithSpecialChars } from './UC3.4.1_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.1_TC4: Download scheda censimento con caratteri speciali nel nome', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.1_TC4', 'Download scheda censimento con caratteri speciali nel nome');
  await downloadCensusSheetWithSpecialChars(page, reporter);
  await verifyDownloadWithSpecialChars(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});