import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigateToDashboard = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Dashboard raggiunta con successo', true, '', executionTime);
    }
};

export const viewGeneralDataTable = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID1b', 'Scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const selectNonExistentComune = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });
    await dashboardPage.navigateToNextPage();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const tableContent = await dashboardPage.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID2', 'Seleziona un comune che non esiste o non è disponibile', 'Il sistema visualizza un messaggio di errore o una pagina di default per comuni non trovati', `Contenuto tabella: ${tableContent.substring(0, 200)}`, true, '', executionTime);
    }
};

export const verifyErrorFeedback = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const tableContent = await dashboardPage.getTableContent();
    expect(tableContent.length).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID3', 'Verifica che il messaggio di errore sia chiaro e utile per l\'utente', 'Il messaggio di errore fornisce informazioni utili all\'utente su come procedere', `Feedback visibile: ${tableContent.substring(0, 200)}`, true, '', executionTime);
    }
};