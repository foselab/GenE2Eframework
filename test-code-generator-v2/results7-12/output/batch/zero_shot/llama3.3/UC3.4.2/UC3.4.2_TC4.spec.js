import { test, expect } from '@playwright/test';

import { deleteMultipleCensusSheets, verifyMultipleDeleteSuccessMessage } from './UC3.4.2_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC4: Boundary test: eliminazione di più schede contemporaneamente', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC4', 'Boundary test: eliminazione di più schede contemporaneamente');
  await deleteMultipleCensusSheets(page, reporter);
  await verifyMultipleDeleteSuccessMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});