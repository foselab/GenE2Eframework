import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { uploadNoSheet, verifyUploadError } from './UC3.3_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.3_TC4: Caricamento scheda censimento senza selezionare file', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.3_TC4', 'Caricamento scheda censimento senza selezionare file');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await uploadNoSheet(page, reporter);
  await verifyUploadError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});