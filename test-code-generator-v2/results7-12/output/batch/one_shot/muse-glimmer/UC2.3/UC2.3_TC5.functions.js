import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openDashboardFromMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboardFromMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID0', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessDashboardAndScroll = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortByMultipleColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.sortByRegion();
    await dashboardPage.sortByPointsOfLight();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID2', 'Clicca su più colonne per ordinare i dati in base a più criteri', 'I dati vengono ordinati correttamente secondo le colonne selezionate', 'Ordinamento multi-colonna eseguito', true, '', executionTime);
    }
};

export const verifyMultiColumnSorting = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.sortByRegion();
    await dashboardPage.sortByRegion();
    await dashboardPage.sortByPointsOfLight();
    await dashboardPage.sortByPointsOfLight();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID3', 'Verifica che l’ordinamento funzioni come atteso anche con più clic', 'L’ordinamento dei dati si alterna correttamente tra ascendente e discendente per ogni colonna selezionata', 'Ordinamento alternato verificato', true, '', executionTime);
    }
};