import { test, expect } from '@playwright/test';

import { deleteCensusSheetWithConfirmation, verifyDeleteSuccessMessage } from './UC3.4.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC1: Elimina scheda censimento con conferma', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC1', 'Elimina scheda censimento con conferma');
  await deleteCensusSheetWithConfirmation(page, reporter);
  await verifyDeleteSuccessMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});