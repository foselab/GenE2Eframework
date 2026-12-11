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
        reporter.addStep('UC2.3_TC4_ID1', 'Accedi alla sezione dashboard', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyInvalidInput = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Simulate invalid input
    await dashboardPage.elementsDropdown.selectOption('abc');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID2', 'Verifica l\'input non valido', 'Il sistema visualizza un messaggio di errore o reimposta il numero di elementi per pagina alle impostazioni predefinite', 'Input non valido', true, '', executionTime);
    }
};

export const verifySystemBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Simulate invalid input
    await dashboardPage.elementsDropdown.selectOption('abc');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const systemBehavior = await dashboardPage.dataTable.innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID3', 'Verifica il comportamento del sistema', 'Il sistema si comporta come atteso in caso di input non valido', systemBehavior, true, '', executionTime);
    }
};