import { test, expect } from '@playwright/test';

import { downloadCensusSheet, verifyDownload } from './UC3.4.1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.1_TC1: Download scheda censimento con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.1_TC1', 'Download scheda censimento con successo');
  await downloadCensusSheet(page, reporter);
  await verifyDownload(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});