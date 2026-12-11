import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, accessDashboardAndScroll, useQuickSelection, verifyQuickSelectionUsability } from './UC2.3_TC6.functions.js';

test("UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");
    await preconditionUC2(page, reporter);
    await accessDashboardAndScroll(page, reporter);
    await useQuickSelection(page, reporter);
    await verifyQuickSelectionUsability(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});