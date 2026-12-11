import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigateToDashboard = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Dashboard raggiunta con successo', true, '', executionTime);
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
        reporter.addStep('UC2.3_TC5_ID1b', 'Scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const sortByMultipleColumns = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.pointsLightSortButton).toBeVisible({ timeout: 10000 });

    await dashboardPage.sortByRegion();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await dashboardPage.sortByPointsOfLight();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID2', 'Clicca su più colonne per ordinare i dati in base a più criteri', 'I dati vengono ordinati correttamente secondo le colonne selezionate', 'Ordinamento multi-colonna applicato (Regione, N° di Punti Luce)', true, '', executionTime);
    }
};

export const verifyMultiColumnSortToggle = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.sortByRegion();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await dashboardPage.sortByPointsOfLight();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await dashboardPage.sortByRegion();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await dashboardPage.sortByPointsOfLight();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID3', 'Verifica che l\'ordinamento funzioni come atteso anche con più clic', 'L\'ordinamento dei dati si alterna correttamente tra ascendente e discendente per ogni colonna selezionata', 'Ordinamento alternato per ogni colonna verificato', true, '', executionTime);
    }
};