import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToDashboard, scrollToGeneralDataTable, verifyTablePagination } from './UC2.3_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToDashboard as navigateToDashboardUC2 } from '../UC2/UC2_TC1.functions.js';

test("UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");

    await performValidLogin(page, null);
    await navigateToDashboardUC2(page, null);
    await navigateToDashboard(page, reporter);
    await scrollToGeneralDataTable(page, reporter);
    await verifyTablePagination(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});