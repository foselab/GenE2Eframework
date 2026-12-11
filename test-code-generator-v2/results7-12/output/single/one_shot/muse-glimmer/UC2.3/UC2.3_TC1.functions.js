import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { accessPlatformAsRegisteredUser, openDashboardSection } from '../UC2/UC2_TC1.functions.js';

export const ensurePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await accessPlatformAsRegisteredUser(page, null);
    await openDashboardSection(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID0', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const verifyDashboardSection = async function(page, reporter) {
    const startTime = new Date().getTime();

    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'Dashboard visibile', true, '', executionTime);
    }
};

export const verifyGeneralDataTableVisible = async function(page, reporter) {
    const startTime = new Date().getTime();

    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboard.generalDataTable).toBeVisible({ timeout: 10000 });

    const content = await dashboard.getTableContent();
    const isVisible = await dashboard.isTableVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', `Tabella visibile: ${isVisible}, contenuto lunghezza: ${content.length}`, true, '', executionTime);
    }
};

export const verifyPaginationAndElements = async function(page, reporter) {
    const startTime = new Date().getTime();

    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.nextButton).toBeVisible({ timeout: 10000 });
    await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });

    await dashboard.changeElementsPerPage('25');
    await dashboard.navigateToNextPage();
    await expect(dashboard.pageOneLink).toBeVisible({ timeout: 10000 });
    await dashboard.navigateToPageOne();

    const nextVisible = await dashboard.isNextButtonVisible();
    const dropdownVisible = await dashboard.isElementsDropdownVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', `Next visibile: ${nextVisible}, Dropdown visibile: ${dropdownVisible}`, true, '', executionTime);
    }
};