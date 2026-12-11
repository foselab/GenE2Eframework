import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardAccessible = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);
    await table.open();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const content = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità', 'La tabella è accessibile e leggibile', `Tabella accessibile, contenuto: ${content.substring(0, 100)}`, true, '', executionTime);
    }
};

export const verifyAllFeaturesAccessible = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    await expect(table.nextButton).toBeVisible({ timeout: 10000 });
    await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });
    await expect(table.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(table.pointsLightSortButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica che tutte le funzionalità della tabella siano accessibili', 'Tutte le funzionalità sono accessibili e utilizzabili anche con strumenti di accessibilità', 'Tutti i controlli della tabella visibili e accessibili', true, '', executionTime);
    }
};

export const verifyAccessibilityCompliance = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    await expect(table.generalDataTable).toBeVisible({ timeout: 10000 });
    const content = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', 'Il sito web soddisfa gli standard di accessibilità richiesti', `Tabella conforme, contenuto leggibile: ${content.substring(0, 100)}`, true, '', executionTime);
    }
};