import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndCancelAzione, verifyAzioneCancellation } from './UC3.4_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4_TC5: Annullamento dell’azione selezionata', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC5', 'Annullamento dell’azione selezionata');
  await openCensusSheetPageAndCancelAzione(page, reporter);
  await verifyAzioneCancellation(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});