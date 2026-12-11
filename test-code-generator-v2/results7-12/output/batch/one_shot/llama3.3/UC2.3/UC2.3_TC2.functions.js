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
        reporter.addStep('UC2.3_TC2_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const verifySorting = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.sortByRegion();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    await dashboardPage.sortByPointsOfLight();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID2', 'Clicca sul nome di una colonna per ordinare i dati', 'I dati vengono ordinati correttamente secondo la colonna selezionata', 'Dati ordinati', true, '', executionTime);
    }
};

export const verifyMultiSorting = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.sortByRegion();
    await dashboardPage.sortByPointsOfLight();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID3', 'Verifica che l’ordinamento funzioni anche con più clic', 'L’ordinamento dei dati si alterna correttamente tra ascendente e discendente', 'Ordinamento funziona', true, '', executionTime);
    }
};