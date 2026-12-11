import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginWithValidCredentials, openDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const accessDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    await openDashboard(page, reporter);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard visibile', true, '', executionTime);
    }
};

export const verifyGeneralDataTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const generalDataTable = new DashboardPageGeneralDataTable(page);

    await expect(generalDataTable.generalDataTable).toBeVisible({ timeout: 10000 });
    await expect(generalDataTable.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const verifyPaginationAndSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const generalDataTable = new DashboardPageGeneralDataTable(page);

    await generalDataTable.navigateToNextPage();
    await expect(generalDataTable.nextButton).toBeVisible({ timeout: 10000 });
    await generalDataTable.navigateToPageOne();
    await expect(generalDataTable.pageOneLink).toBeVisible({ timeout: 10000 });
    await generalDataTable.changeElementsPerPage();
    await expect(generalDataTable.elementsDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Funzionalità di scrolling e selezione funzionano', true, '', executionTime);
    }
};