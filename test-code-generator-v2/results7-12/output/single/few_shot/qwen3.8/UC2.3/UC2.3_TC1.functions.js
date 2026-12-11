import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAndVerify, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    await loginAndVerify(page, null);
    await openDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyGeneralDataTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardTable = new DashboardPageGeneralDataTable(page);

    await dashboardTable.open();
    await expect(dashboardTable.dataTable).toBeVisible({ timeout: 10000 });
    const tableContent = await dashboardTable.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', `Tabella visibile con contenuto: ${tableContent.substring(0, 50)}...`, true, '', executionTime);
    }
};

export const verifyTableFunctionality = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardTable = new DashboardPageGeneralDataTable(page);

    await expect(dashboardTable.nextButton).toBeVisible({ timeout: 10000 });
    await dashboardTable.navigateToNextPage();
    await expect(dashboardTable.dataTable).toBeVisible({ timeout: 10000 });
    
    await dashboardTable.changeElementsPerPage('25');
    await expect(dashboardTable.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Navigazione e cambio elementi per pagina funzionanti', true, '', executionTime);
    }
};