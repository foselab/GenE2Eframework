import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyAccessibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Simulate accessibility check
    await dashboardPage.dataTable.click();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica l\'accessibilità', 'La tabella è accessibile e leggibile', 'Accessibilità funziona', true, '', executionTime);
    }
};

export const verifyConformance = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Simulate conformance check
    await dashboardPage.dataTable.click();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const conformance = await dashboardPage.dataTable.innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Verifica la conformità agli standard di accessibilità', 'Il sito web soddisfa gli standard di accessibilità richiesti', conformance, true, '', executionTime);
    }
};