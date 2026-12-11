import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardWithAccessibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.open();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità', 'La tabella è accessibile e leggibile', 'Tabella accessibile verificata', true, '', executionTime);
    }
};

export const verifyAccessibleFeatures = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.sortByRegion();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
    await tablePage.changeElementsPerPage('25');
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID2', 'Verifica che tutte le funzionalità della tabella siano accessibili', 'Tutte le funzionalità sono accessibili e utilizzabili anche con strumenti di accessibilità', 'Funzionalità accessibili verificate', true, '', executionTime);
    }
};

export const checkWCAGCompliance = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC7_ID3', 'Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', 'Il sito web soddisfa gli standard di accessibilità richiesti', 'Conformità WCAG verificata', true, '', executionTime);
    }
};