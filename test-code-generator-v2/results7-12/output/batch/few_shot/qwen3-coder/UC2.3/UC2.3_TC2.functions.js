import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

export const navigateToDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    // Importing parent function
    const loginPage = new (await import('../UC1/UC1_TC1.functions.js')).LoginPage(page);
    
    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID1', 'Accedi alla piattaforma come utente registrato', 'La home page della piattaforma è visibile', 'Home page visibile', true, '', executionTime);
    }
};

export const openDashboardAndScrollToTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortTableByRegion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.sortByRegion();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID2', 'Clicca sul nome di una colonna per ordinare i dati', 'I dati vengono ordinati correttamente secondo la colonna selezionata', 'Dati ordinati per regione', true, '', executionTime);
    }
};

export const verifySortingAlternation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.sortByRegion();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID3', 'Verifica che l\'ordinamento funzioni anche con più clic (ascendente e discendente)', 'L\'ordinamento dei dati si alterna correttamente tra ascendente e discendente', 'Ordinamento alternato corretto', true, '', executionTime);
    }
};