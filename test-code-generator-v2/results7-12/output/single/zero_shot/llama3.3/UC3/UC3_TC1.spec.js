import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened } from './UC3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_TC1: Apertura interfaccia gestione schede censimento con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3_TC1", "Apertura interfaccia gestione schede censimento con successo");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});