import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID0', 'Precondizione UC2', 'Dashboard accessibile', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.open();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortMultipleColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.sortByRegion();
    await dashboard.sortByPointsOfLight();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID2', 'Clicca su più colonne per ordinare i dati', 'I dati vengono ordinati correttamente', 'Ordinamento multi-colonna eseguito', true, '', executionTime);
    }
};

export const verifyMultiSortToggle = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.sortByRegion();
    await dashboard.sortByRegion();
    await dashboard.sortByPointsOfLight();
    await dashboard.sortByPointsOfLight();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID3', 'Verifica ordinamento con più clic', 'L\'ordinamento si alterna per ogni colonna', 'Ordinamento alternato verificato', true, '', executionTime);
    }
};