import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { clickAzioniButton, verifyAzioniPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { clickAzioneDelete, clickConfirmAzioneDelete, verifyDeleteSuccessMessage } from './UC3.4.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC1: Elimina scheda censimento con conferma', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.4.2_TC1", "Elimina scheda censimento con conferma");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);
  await clickAzioniButton(page, reporter);
  await verifyAzioniPalette(page, reporter);
  await clickAzioneDelete(page, reporter);
  await clickConfirmAzioneDelete(page, reporter);
  await verifyDeleteSuccessMessage(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});