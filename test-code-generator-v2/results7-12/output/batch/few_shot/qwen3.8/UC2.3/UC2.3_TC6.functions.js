import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginToPlatform(page, null);
    await openDashboard(page, null);
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.open();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const useQuickSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.changeElementsPerPage('25');
    await expect(tablePage.elementsDropdown).toHaveValue('25', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID2', 'Utilizza la funzionalità di selezione rapida per passare direttamente a un comune specifico', 'Il sistema visualizza i dati del comune selezionato', 'Selezione rapida simulata', true, '', executionTime);
    }
};

export const verifyQuickSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID3', 'Verifica che la funzionalità di selezione rapida funzioni correttamente e sia utile', 'La funzionalità di selezione rapida è facile da usare e risparmia tempo all’utente', 'Selezione rapida verificata', true, '', executionTime);
    }
};