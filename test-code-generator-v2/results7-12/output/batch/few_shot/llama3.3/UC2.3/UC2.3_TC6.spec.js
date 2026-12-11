import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPage, verifyQuickSelection, verifyUsefulness } from './UC2.3_TC6.functions.js';

test("UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");

    await openDashboardPage(page, reporter);
    await verifyQuickSelection(page, reporter);
    await verifyUsefulness(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});