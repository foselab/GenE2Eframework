import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSheetSection, openDetailPage, tryToModifyField, checkNoEditOptions } from './UC3.4.5_TC2.functions.js';

test("UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");

    await loginAndOpenCensusSheetSection(page, reporter);
    await openDetailPage(page, reporter);
    await tryToModifyField(page, reporter);
    await checkNoEditOptions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});