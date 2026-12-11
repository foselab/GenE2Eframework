import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPageWithoutData, verifyNoDataMessage } from './UC3_1_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_1_TC2: Visualizzazione schede censimento con nessun dato', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_1_TC2', 'Visualizzazione schede censimento con nessun dato');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPageWithoutData(page, reporter);
  await verifyNoDataMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});