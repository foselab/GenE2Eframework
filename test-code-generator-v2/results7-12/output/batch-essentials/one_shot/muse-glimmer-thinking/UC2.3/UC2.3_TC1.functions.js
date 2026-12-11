import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, verifyHomePageVisible, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    await verifyHomePageVisible(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID0', 'Precondition UC2', 'Dashboard accessibile', 'Precondition completata', true, '', executionTime);
    }
};

export const verifyTableVisible = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const content = await dashboard.getTableContent();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Scorri fino alla tabella dati generali', 'Tabella visibile e contiene informazioni', `Lunghezza contenuto ${content.length}`, true, '', executionTime);
    }
};

export const verifyPaginationAndElements = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.nextButton).toBeVisible({ timeout: 10000 });
    await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });
    await dashboard.changeElementsPerPage('25');
    await page.waitForLoadState('networkidle');
    await dashboard.navigateToNextPage();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Verifica scrolling e selezione elementi per pagina', 'Funzionalità funzionano correttamente', 'Paginazione e dropdown operativi', true, '', executionTime);
    }
};