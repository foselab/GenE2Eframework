import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { scrollToGeneralDataTable, verifyTablePaginationFeatures } from './UC2.3_TC1.functions.js';

test.describe('UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite', () => {
  test('should display general data table with default settings', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");
    
    await performLogin({ page, reporter });
    
    if (reporter) {
      reporter.addStep('Accedi alla piattaforma come utente registrato');
    }
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openDashboard({ page, reporter });
    
    // Verify dashboard is loaded
    await expect(page).toHaveURL(/dashboard/, { timeout: 20000 });
    
    await scrollToGeneralDataTable({ page, reporter });
    
    const dashboardPageGeneralDataTable = new (await import('../../models/page_object_models/dashboard_page_general_data_table.js')).DashboardPageGeneralDataTable(page);
    await expect(dashboardPageGeneralDataTable.dataTable).toBeVisible({ timeout: 10000 });
    
    await verifyTablePaginationFeatures({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});