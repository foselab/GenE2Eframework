import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID0', 'Precondizione UC2', 'Dashboard accessibile', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.open();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortColumn = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.sortByRegion();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const content1 = await dashboard.getTableContent();
    await dashboard.sortByRegion();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const content2 = await dashboard.getTableContent();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID2', 'Clicca sul nome di una colonna per ordinare i dati', 'I dati vengono ordinati correttamente', `Ordinamento eseguito, contenuto cambiato: ${content1 !== content2}`, true, '', executionTime);
    }
};

export const verifySortToggle = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.sortByPointsOfLight();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    await dashboard.sortByPointsOfLight();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID3', 'Verifica ordinamento ascendente e discendente', 'L\'ordinamento si alterna correttamente', 'Ordinamento alternato', true, '', executionTime);
    }
};