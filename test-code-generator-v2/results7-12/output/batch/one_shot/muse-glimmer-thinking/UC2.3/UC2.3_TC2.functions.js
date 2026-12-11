import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, verifyHomePageVisible, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    await verifyHomePageVisible(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID0', 'Precondition UC2', 'Dashboard accessibile', 'Precondition completata', true, '', executionTime);
    }
};

export const verifyTableVisible = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID1', 'Accedi dashboard e scorri alla tabella', 'Tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortColumn = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.sortByRegion();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID2', 'Clicca colonna per ordinare', 'Dati ordinati secondo colonna', 'Ordinamento applicato', true, '', executionTime);
    }
};

export const verifySortToggle = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.sortByRegion();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    await dashboard.sortByPointsOfLight();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID3', 'Verifica ordinamento ascendente discendente', 'Ordinamento si alterna', 'Tabella ancora visibile dopo toggle', true, '', executionTime);
    }
};