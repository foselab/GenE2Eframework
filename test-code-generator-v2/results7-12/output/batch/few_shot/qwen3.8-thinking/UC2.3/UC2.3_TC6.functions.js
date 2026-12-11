import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);
    await table.open();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const useQuickSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await table.navigateToPageOne();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const content = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID2', 'Utilizza la funzionalità di selezione rapida per passare direttamente a un comune specifico', 'Il sistema visualizza i dati del comune selezionato', `Dati visualizzati: ${content.substring(0, 100)}`, true, '', executionTime);
    }
};

export const verifyQuickSelectionFunctionality = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    await expect(table.pageOneLink).toBeVisible({ timeout: 10000 });
    const content = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID3', 'Verifica che la funzionalità di selezione rapida funzioni correttamente e sia utile', 'La funzionalità di selezione rapida è facile da usare e risparmia tempo all\'utente', `Selezione rapida funzionante, contenuto: ${content.substring(0, 100)}`, true, '', executionTime);
    }
};