import { test, expect } from '@playwright/test';

import { cancelDeleteCensusSheet, verifyCensusSheetStillExists } from './UC3.4.2_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC2: Annullamento eliminazione scheda censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC2', 'Annullamento eliminazione scheda censimento');
  await cancelDeleteCensusSheet(page, reporter);
  await verifyCensusSheetStillExists(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});