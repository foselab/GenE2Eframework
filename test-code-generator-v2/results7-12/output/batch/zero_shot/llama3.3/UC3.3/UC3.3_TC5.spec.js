import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { uploadLongNameSheet, verifyUploadSuccess } from './UC3.3_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.3_TC5: Caricamento scheda censimento con nome file troppo lungo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.3_TC5', 'Caricamento scheda censimento con nome file troppo lungo');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await uploadLongNameSheet(page, reporter);
  await verifyUploadSuccess(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});