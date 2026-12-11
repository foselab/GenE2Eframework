import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { verifyDetailPageReadOnly, tryModifyGeneralData, verifyNoEditingOptions } from './UC3.4.5_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.5_TC2: Tentativo di modifica dei dati in pagina di dettaglio', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);
  await verifyDetailPageReadOnly(page, reporter);
  await tryModifyGeneralData(page, reporter);
  await verifyNoEditingOptions(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});