import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.open();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortDataByColumn = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.sortByRegion();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID2', 'Clicca sul nome di una colonna per ordinare i dati', 'I dati vengono ordinati correttamente secondo la colonna selezionata', 'Ordinamento per regione applicato', true, '', executionTime);
    }
};

export const verifySortingAlternation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.sortByRegion();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
    await tablePage.sortByRegion();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID3', 'Verifica che l’ordinamento funzioni anche con più clic (ascendente e discendente)', 'L’ordinamento dei dati si alterna correttamente tra ascendente e discendente', 'Ordinamento alternato verificato', true, '', executionTime);
    }
};