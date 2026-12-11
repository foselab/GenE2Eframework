import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { clickAzioniColumn, clickSchedaColumn, verifyTableIsVisible, verifyRowsAreOrdered, verifyAllColumnsAreVisible } from './UC3.1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.1_TC1: Visualizzazione schede censimento con dati validi e ordinamento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);
  await verifyTableIsVisible(page, reporter);
  await clickSchedaColumn(page, reporter);
  await verifyRowsAreOrdered(page, reporter);
  await verifyAllColumnsAreVisible(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});