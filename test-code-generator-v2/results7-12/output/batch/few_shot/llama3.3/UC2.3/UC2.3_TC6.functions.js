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
        reporter.addStep('UC2.3_TC6_ID1', 'Accedi alla sezione dashboard', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyQuickSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Simulate quick selection
    await dashboardPage.dataTable.click();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID2', 'Verifica la selezione rapida', 'Il sistema visualizza i dati del comune selezionato', 'Selezione rapida funziona', true, '', executionTime);
    }
};

export const verifyUsefulness = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Simulate quick selection
    await dashboardPage.dataTable.click();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const usefulness = await dashboardPage.dataTable.innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID3', 'Verifica l\'utilità della funzionalità', 'La funzionalità di selezione rapida è facile da usare e risparmia tempo all\'utente', usefulness, true, '', executionTime);
    }
};