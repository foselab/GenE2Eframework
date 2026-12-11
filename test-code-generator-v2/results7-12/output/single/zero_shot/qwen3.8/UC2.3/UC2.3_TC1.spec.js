import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import {
  openDashboard,
  verifyGeneralDataTable,
  verifyPaginationAndElementsPerPage
} from './UC2.3_TC1.functions.js';

test.describe('UC2.3_TC1: Visualizzazione tabella dati generali con impostazioni predefinite', () => {
  test('Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");

    await performLogin(page, reporter);

    await openDashboard(page, reporter);

    await verifyGeneralDataTable(page, reporter);

    await verifyPaginationAndElementsPerPage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});