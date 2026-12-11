import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetDetailPage, attemptToModifyAreaField, verifyNoEditingOptionsAvailable } from './UC3.4.5_TC2.functions.js';

test("UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");

    await openCensusSheetDetailPage(page, reporter);
    await attemptToModifyAreaField(page, reporter);
    await verifyNoEditingOptionsAvailable(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});