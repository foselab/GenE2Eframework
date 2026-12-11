import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectDownloadOperation, waitDownloadComplete } from './UC3.4.1_TC1.functions.js';

test('UC3.4.1_TC1 - Download scheda censimento con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.1_TC1', 'Download scheda censimento con successo');

  await preconditionUC3(page, reporter);
  const download = await selectDownloadOperation(page, reporter);
  await waitDownloadComplete(page, reporter, download);

  reporter.onTestEnd(test, { status: 'passed' });
});