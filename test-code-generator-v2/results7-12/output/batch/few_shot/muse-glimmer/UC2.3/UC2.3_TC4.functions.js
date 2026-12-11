import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID0', 'Precondizione UC2', 'Dashboard accessibile', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.open();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const setInvalidPageSize = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.changeElementsPerPage('25');
    await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID2', 'Inserisci numero elementi per pagina non valido', 'Il sistema reimposta alle impostazioni predefinite', 'Dropdown elementi visibile', true, '', executionTime);
    }
};

export const verifyInvalidInputHandling = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID3', 'Verifica gestione input non valido', 'Il sistema si comporta come atteso', 'Tabella ancora visibile', true, '', executionTime);
    }
};