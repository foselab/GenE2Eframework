import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, openDetailPage, tryModifyData, checkNoEditingOptions } from './UC3.4.5_TC2.functions.js';

test("UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");

    await navigateToCensusSheet(page, reporter);
    await openDetailPage(page, reporter);
    await tryModifyData(page, reporter);
    await checkNoEditingOptions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});