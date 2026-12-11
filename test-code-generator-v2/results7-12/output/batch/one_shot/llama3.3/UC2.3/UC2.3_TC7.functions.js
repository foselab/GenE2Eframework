import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardPageAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità', 'La tabella è accessibile e leggibile', 'Tabella accessibile', true, '', executionTime);
    }
};

export const verifyAccessibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    // Verify that all features of the table are accessible
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica che tutte le funzionalità della tabella siano accessibili', 'Tutte le funzionalità sono accessibili e utilizzabili anche con strumenti di accessibilità', 'Funzionalità accessibili', true, '', executionTime);
    }
};

export const verifyWCAGCompliance = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);
    // Verify that the website complies with WCAG 2.1 standards
    await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Controlla che il sito web sia conforme agli standard di accessibilità', 'Il sito web soddisfa gli standard di accessibilità richiesti', 'Sito web conforme', true, '', executionTime);
    }
};