import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  openCensusSheetDetailReadOnly,
  attemptToModifyGeneralData,
  verifyNoEditingOptions
} from './UC3.4.5_TC2.functions.js';

test.describe('UC3.4.5_TC2: Tentativo di modifica dei dati in pagina di dettaglio', () => {
  test('Tentativo di modifica dei dati in pagina di dettaglio', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");

    await openCensusSheetDetailReadOnly(page, reporter);

    await attemptToModifyGeneralData(page, reporter);

    await verifyNoEditingOptions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});