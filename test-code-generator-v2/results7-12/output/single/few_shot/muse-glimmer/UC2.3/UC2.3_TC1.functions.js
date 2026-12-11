import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifyTableVisible = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await table.open();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    await expect(table.generalDataTable).toBeVisible({ timeout: 10000 });

    const content = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri fino alla sezione tabellare dati generali', 'La tabella dei dati generali è visibile e contiene informazioni', `Tabella visibile, contenuto lunghezza ${content.length}`, true, '', executionTime);
    }
};

export const verifyPaginationControls = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await expect(table.nextButton).toBeVisible({ timeout: 10000 });
    await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });

    await table.navigateToNextPage();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });

    await table.navigateToPageOne();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });

    await table.changeElementsPerPage('25');
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica scrolling e selezione elementi per pagina', 'Funzionalità di paginazione funzionano correttamente', 'Paginazione e dropdown operativi', true, '', executionTime);
    }
};