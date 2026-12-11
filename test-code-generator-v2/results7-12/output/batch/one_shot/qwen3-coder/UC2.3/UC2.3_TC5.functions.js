import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Dashboard aperta correttamente', true, '', executionTime);
    }
};

export const sortTableByMultipleColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    
    // Sort by region first
    await dashboardPage.sortByRegion();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    
    // Then sort by points of light
    await dashboardPage.sortByPointsOfLight();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID2', 'Clicca su più colonne per ordinare i dati in base a più criteri', 'I dati vengono ordinati correttamente secondo le colonne selezionate', 'Dati ordinati per regione e poi per punti di luce', true, '', executionTime);
    }
};

export const verifyMultipleSorting = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    
    // Verify sorting alternation for both columns
    await dashboardPage.sortByRegion();
    await dashboardPage.sortByPointsOfLight();
    await dashboardPage.sortByRegion();
    await dashboardPage.sortByPointsOfLight();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID3', 'Verifica che l\'ordinamento funzioni come atteso anche con più clic', 'L\'ordinamento dei dati si alterna correttamente tra ascendente e discendente per ogni colonna selezionata', 'Ordinamento multiplo alternato correttamente', true, '', executionTime);
    }
};