import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToDashboard, openDashboardAndScrollToTable, selectCommunityQuickly, verifyQuickSelection } from './UC2.3_TC6.functions.js';

test("UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");

    await navigateToDashboard(page, reporter);
    await openDashboardAndScrollToTable(page, reporter);
    await selectCommunityQuickly(page, reporter);
    await verifyQuickSelection(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});