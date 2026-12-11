import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { accessPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatform(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID0', 'Precondizione UC2', 'Utente autenticato', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openDashboardStep = async function(page, reporter) {
    const startTime = new Date().getTime();
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard visualizzata', true, '', executionTime);
    }
};

export const verifyTableVisible = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.open();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const content = await dashboard.getTableContent();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', `Tabella visibile, contenuto lunghezza ${content.length}`, true, '', executionTime);
    }
};

export const verifyPaginationControls = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.nextButton).toBeVisible({ timeout: 10000 });
    await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });
    await dashboard.changeElementsPerPage('25');
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    await dashboard.navigateToNextPage();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    await dashboard.navigateToPageOne();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Paginazione e selezione elementi funzionanti', true, '', executionTime);
    }
};