import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPageAndTable, verifyQuickSelection, verifyQuickSelectionUsability } from './UC2.3_TC6.functions.js';

test("UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");

    await openDashboardPageAndTable(page, reporter);
    await verifyQuickSelection(page, reporter);
    await verifyQuickSelectionUsability(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});