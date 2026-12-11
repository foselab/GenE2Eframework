import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLoginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { verifyTableVisible, verifyPaginationControls } from './UC2.3_TC1.functions.js';

test("UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");

    await performLoginPrecondition(page, reporter);
    await openDashboard(page, reporter);
    await verifyTableVisible(page, reporter);
    await verifyPaginationControls(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});