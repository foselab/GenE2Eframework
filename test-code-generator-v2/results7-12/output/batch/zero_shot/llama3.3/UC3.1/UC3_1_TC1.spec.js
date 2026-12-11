import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened, clickAzioniColumn, verifyRowsAreOrdered, scrollHorizontally, verifyAllColumnsAreVisible } from './UC3_1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_1_TC1: Visualizzazione schede censimento con dati validi e ordinamento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_1_TC1', 'Visualizzazione schede censimento con dati validi e ordinamento');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);
  await clickAzioniColumn(page, reporter);
  await verifyRowsAreOrdered(page, reporter);
  await scrollHorizontally(page, reporter);
  await verifyAllColumnsAreVisible(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});