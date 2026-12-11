import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndClickDettaglioButton, verifyReadOnlyMode, tryToModifyField, verifyNoEditOptions } from './UC3.4.5_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.5_TC2: Tentativo di modifica dei dati in pagina di dettaglio', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.5_TC2', 'Tentativo di modifica dei dati in pagina di dettaglio');
  await openCensusSheetPageAndClickDettaglioButton(page, reporter);
  await verifyReadOnlyMode(page, reporter);
  await tryToModifyField(page, reporter);
  await verifyNoEditOptions(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});