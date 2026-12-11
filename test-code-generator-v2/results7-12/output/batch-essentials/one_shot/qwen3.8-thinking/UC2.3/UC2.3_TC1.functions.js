import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigateToDashboard = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard raggiunta con successo', true, '', executionTime);
    }
};

export const viewGeneralDataTable = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const verifyPaginationAndElementsPerPage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });
    await dashboardPage.navigateToNextPage();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });
    await dashboardPage.changeElementsPerPage('10');
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await dashboardPage.navigateToPageOne();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Paginazione e selezione elementi per pagina funzionanti', true, '', executionTime);
    }
};