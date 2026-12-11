import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_accessDashboard,
  step2_verifyGeneralDataTable,
  step3_verifyPaginationAndElementsPerPage
} from './UC2.3_TC1.functions.js';

test.describe('UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite', () => {
  test('Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.3_TC1', 'Visualizzazione tabella dati generali con impostazioni predefinite');

    await step1_accessDashboard(page, reporter);
    await step2_verifyGeneralDataTable(page, reporter);
    await step3_verifyPaginationAndElementsPerPage(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});