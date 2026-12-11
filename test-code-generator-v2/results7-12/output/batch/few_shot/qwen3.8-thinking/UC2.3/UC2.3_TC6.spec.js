import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessDashboardAndTable, useQuickSelection, verifyQuickSelectionFunctionality } from './UC2.3_TC6.functions.js';

test("UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");

    await accessDashboardAndTable(page, reporter);
    await useQuickSelection(page, reporter);
    await verifyQuickSelectionFunctionality(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});