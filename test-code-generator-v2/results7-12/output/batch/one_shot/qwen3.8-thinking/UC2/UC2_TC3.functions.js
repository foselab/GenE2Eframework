import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAndAccessDashboard = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const sidebarPage = new SidebarPage(page);
    await page.waitForLoadState('networkidle');
    await sidebarPage.clickDashboardLink();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID1', 'Accedi alla piattaforma con profilo utente', 'Le funzionalità e le informazioni visualizzate nella dashboard variano in base al ruolo', 'Dashboard caricata con il profilo corrente', true, '', executionTime);
    }
};

export const verifyRoleSpecificFeatures = async function (page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
    await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID2', 'Verifica la presenza di funzioni e sezioni specifiche per ogni tipo di utente', 'Tutte le funzionalità previste per il ruolo sono accessibili e funzionanti', 'Link dashboard e scheda censimento visibili e accessibili', true, '', executionTime);
    }
};