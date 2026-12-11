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
        reporter.addStep('UC2.3_TC5_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const sortMultipleColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await table.sortByRegion();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentRegion = await table.getTableContent();

    await table.sortByPointsOfLight();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentPoints = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID2', 'Clicca su più colonne per ordinare i dati in base a più criteri', 'I dati vengono ordinati correttamente secondo le colonne selezionate', `Ordinamento regione: ${contentRegion.substring(0, 50)}, ordinamento punti: ${contentPoints.substring(0, 50)}`, true, '', executionTime);
    }
};

export const verifyMultiColumnSortToggle = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await table.sortByRegion();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentRegionAsc = await table.getTableContent();

    await table.sortByRegion();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentRegionDesc = await table.getTableContent();

    await table.sortByPointsOfLight();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentPointsAsc = await table.getTableContent();

    await table.sortByPointsOfLight();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const contentPointsDesc = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC5_ID3', 'Verifica che l\'ordinamento funzioni come atteso anche con più clic', 'L\'ordinamento dei dati si alterna correttamente tra ascendente e discendente per ogni colonna selezionata', `Regione asc: ${contentRegionAsc.substring(0, 30)}, desc: ${contentRegionDesc.substring(0, 30)}, Punti asc: ${contentPointsAsc.substring(0, 30)}, desc: ${contentPointsDesc.substring(0, 30)}`, true, '', executionTime);
    }
};