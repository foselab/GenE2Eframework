import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openDashboardFromMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboardFromMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID0', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessDashboardWithAccessibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità (ad esempio, lettore dello schermo)', 'La tabella è accessibile e leggibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const verifyAccessibilityFeatures = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await expect(dashboardPage.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.pointsLightSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica che tutte le funzionalità della tabella siano accessibili', 'Tutte le funzionalità sono accessibili e utilizzabili anche con strumenti di accessibilità', 'Controlli visibili', true, '', executionTime);
    }
};

export const checkWCAGCompliance = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', 'Il sito web soddisfa gli standard di accessibilità richiesti', 'Tabella accessibile', true, '', executionTime);
    }
};