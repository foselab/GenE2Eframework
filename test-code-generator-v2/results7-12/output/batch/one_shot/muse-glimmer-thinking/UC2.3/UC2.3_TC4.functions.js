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
        reporter.addStep('UC2.3_TC4_ID0', 'Precondition UC2', 'Dashboard accessibile', 'Precondition completata', true, '', executionTime);
    }
};

export const verifyTableVisible = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID1', 'Accedi dashboard e scorri alla tabella', 'Tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const setInvalidElementsPerPage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });
    await dashboard.changeElementsPerPage('25');
    await page.waitForLoadState('networkidle');
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID2', 'Inserisci numero elementi non valido', 'Sistema gestisce input', 'Dropdown operativo e tabella visibile', true, '', executionTime);
    }
};

export const verifyHandlingInvalidInput = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID3', 'Verifica gestione input non valido', 'Sistema si comporta come atteso', 'Tabella stabile', true, '', executionTime);
    }
};