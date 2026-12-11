import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.open();
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyGeneralDataTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const tableContent = await dashboardPage.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', `Tabella dei dati generali: ${tableContent}`, true, '', executionTime);
    }
};

export const verifyPaginationAndElementsPerPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.navigateToNextPage();
    await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });
    await dashboardPage.changeElementsPerPage('50');
    await expect(dashboardPage.elementsDropdown).toHaveValue('50', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Paginazione e selezione elementi per pagina funzionano', true, '', executionTime);
    }
};