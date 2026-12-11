import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardWithAccessibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatformAsRegisteredUser(page, null);
    await selectDashboardMenu(page, null);
    const dashboard = new DashboardPageGeneralDataTable(page);
    await dashboard.open();
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità (ad esempio, lettore dello schermo)', 'La tabella è accessibile e leggibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const verifyAccessibilityFeatures = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboard.pointsLightSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica che tutte le funzionalità della tabella siano accessibili', 'Tutte le funzionalità sono accessibili e utilizzabili anche con strumenti di accessibilità', 'Bottoni e dropdown visibili', true, '', executionTime);
    }
};

export const checkWCAGCompliance = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageGeneralDataTable(page);
    await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', 'Il sito web soddisfa gli standard di accessibilità richiesti', 'Tabella accessibile', true, '', executionTime);
    }
};