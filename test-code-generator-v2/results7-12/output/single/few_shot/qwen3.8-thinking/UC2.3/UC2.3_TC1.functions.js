import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndOpenDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await openDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard aperta con successo', true, '', executionTime);
    }
};

export const verifyGeneralDataTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardTable = new DashboardPageGeneralDataTable(page);

    await expect(dashboardTable.dataTable).toBeVisible({ timeout: 20000 });
    const tableContent = await dashboardTable.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', `Tabella visibile, contenuto: ${tableContent.substring(0, 100)}`, true, '', executionTime);
    }
};

export const verifyPaginationAndElements = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardTable = new DashboardPageGeneralDataTable(page);

    await expect(dashboardTable.nextButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardTable.elementsDropdown).toBeVisible({ timeout: 10000 });

    await dashboardTable.changeElementsPerPage('10');
    await expect(dashboardTable.elementsDropdown).toHaveValue('10', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Paginazione e selezione elementi per pagina funzionanti', true, '', executionTime);
    }
};