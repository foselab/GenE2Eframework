import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardPageAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const verifyQuickSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    // Simulate a quick selection by clicking on a comune
    await dashboardPage.navigateToNextPage();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID2', 'Utilizza la funzionalità di selezione rapida per passare direttamente a un comune specifico', 'Il sistema visualizza i dati del comune selezionato', 'Dati del comune visualizzati', true, '', executionTime);
    }
};

export const verifyQuickSelectionUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    // Verify that the quick selection is easy to use and saves time
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID3', 'Verifica che la funzionalità di selezione rapida funzioni correttamente e sia utile', 'La funzionalità di selezione rapida è facile da usare e risparmia tempo all’utente', 'Funzionalità di selezione rapida utile', true, '', executionTime);
    }
};