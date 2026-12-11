import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { uploadSpecialNameSheet, verifyUploadSuccess } from './UC3.3_TC6.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.3_TC6: Caricamento scheda censimento con caratteri speciali nel nome del file', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.3_TC6', 'Caricamento scheda censimento con caratteri speciali nel nome del file');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await uploadSpecialNameSheet(page, reporter);
  await verifyUploadSuccess(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});