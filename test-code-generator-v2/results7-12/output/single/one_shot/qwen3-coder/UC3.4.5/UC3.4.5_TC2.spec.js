import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetDetail, attemptToModifyField, verifyNoEditingOptions } from './UC3.4.5_TC2.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheet as uc3Navigate } from '../UC3/UC3_TC1.functions.js';

test("UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");

    await performValidLogin(page, null);
    await uc3Navigate(page, null);
    await openCensusSheetDetail(page, reporter);
    await attemptToModifyField(page, reporter);
    await verifyNoEditingOptions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});