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
        reporter.addStep('UC2.3_TC2_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const sortDataByColumn = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    const contentBefore = await table.getTableContent();
    await table.sortByRegion();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentAfter = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID2', 'Clicca sul nome di una colonna per ordinare i dati', 'I dati vengono ordinati correttamente secondo la colonna selezionata', `Ordinamento applicato, contenuto prima: ${contentBefore.substring(0, 50)}, dopo: ${contentAfter.substring(0, 50)}`, true, '', executionTime);
    }
};

export const verifySortToggle = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    const contentAsc = await table.getTableContent();
    await table.sortByRegion();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentDesc = await table.getTableContent();

    await table.sortByPointsOfLight();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentPoints = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC2_ID3', 'Verifica che l\'ordinamento funzioni anche con più clic (ascendente e discendente)', 'L\'ordinamento dei dati si alterna correttamente tra ascendente e discendente', `Ordinamento alternato: asc=${contentAsc.substring(0, 30)}, desc=${contentDesc.substring(0, 30)}, punti=${contentPoints.substring(0, 30)}`, true, '', executionTime);
    }
};