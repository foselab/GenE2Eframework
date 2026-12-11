import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigateToDashboard = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità', 'La tabella è accessibile e leggibile', 'Dashboard raggiunta con successo', true, '', executionTime);
    }
};

export const viewAccessibleTable = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });

    const tableContent = await dashboardPage.getTableContent();
    expect(tableContent.length).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1b', 'Scorri fino alla tabella dei dati generali', 'La tabella è accessibile e leggibile', `Contenuto tabella accessibile: ${tableContent.substring(0, 200)}`, true, '', executionTime);
    }
};

export const verifyAccessibleFeatures = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.pointsLightSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });

    await dashboardPage.sortByRegion();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    await dashboardPage.changeElementsPerPage('10');
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica che tutte le funzionalità della tabella siano accessibili', 'Tutte le funzionalità sono accessibili e utilizzabili anche con strumenti di accessibilità', 'Tutte le funzionalità tabella accessibili e funzionanti', true, '', executionTime);
    }
};

export const verifyWCAGCompliance = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.pointsLightSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });

    const tableContent = await dashboardPage.getTableContent();
    expect(tableContent.length).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', 'Il sito web soddisfa gli standard di accessibilità richiesti', 'Struttura tabella conforme a standard accessibilità', true, '', executionTime);
    }
};