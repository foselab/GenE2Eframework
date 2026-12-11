import { test, expect } from '@playwright/test';

import { tryDownloadWithoutSelection, verifyError } from './UC3.4.1_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.1_TC2: Download scheda censimento senza selezionare il file', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.1_TC2', 'Download scheda censimento senza selezionare il file');
  await tryDownloadWithoutSelection(page, reporter);
  await verifyError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});