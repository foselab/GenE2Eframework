import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { clickAzioniButton, verifyAzioniPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { clickDeleteButton, clickCancelDeleteButton, verifyDeleteConfirmation, verifyDeleteCancelled } from './UC3.4.2_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC2: Annullamento eliminazione scheda censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.4.2_TC2", "Annullamento eliminazione scheda censimento");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);
  await clickAzioniButton(page, reporter);
  await verifyAzioniPalette(page, reporter);
  await clickDeleteButton(page, reporter);
  await verifyDeleteConfirmation(page, reporter);
  await clickCancelDeleteButton(page, reporter);
  await verifyDeleteCancelled(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});