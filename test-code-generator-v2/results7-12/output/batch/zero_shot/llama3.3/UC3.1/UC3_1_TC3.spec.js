import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, clickMultipleColumns, verifyRowsAreOrderedMultiple } from './UC3_1_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_1_TC3: Visualizzazione schede censimento con ordinamento su più colonne', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_1_TC3', 'Visualizzazione schede censimento con ordinamento su più colonne');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await clickMultipleColumns(page, reporter);
  await verifyRowsAreOrderedMultiple(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});