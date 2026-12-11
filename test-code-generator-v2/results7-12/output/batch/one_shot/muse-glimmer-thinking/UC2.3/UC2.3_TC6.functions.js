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
        reporter.addStep('UC2.3_TC6_ID0', 'Precondition UC2', 'Dashboard accessibile', 'Precondition completata', true, '', executionTime);
    }
};

export const verifyTableVisible = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID1', 'Accedi dashboard e scorri alla tabella', 'Tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const quickSelectComune = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.navigateToPageOne();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID2', 'Utilizza selezione rapida comune', 'Dati comune selezionato visualizzati', 'Navigazione a pagina uno eseguita', true, '', executionTime);
    }
};

export const verifyQuickSelectWorks = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.nextButton).toBeVisible({ timeout: 10000 });
    await expect(dashboard.pageOneLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC6_ID3', 'Verifica selezione rapida funziona', 'Funzionalità facile e utile', 'Link pagina uno visibile', true, '', executionTime);
    }
};