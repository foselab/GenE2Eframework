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
        reporter.addStep('UC2_TC4_ID1', 'Accedi alla piattaforma utilizzando il browser corrente', 'La dashboard si apre e funziona correttamente su ogni browser', `Dashboard caricata su browser: ${reporter.getBrowserName ? reporter.getBrowserName() : 'current'}`, true, '', executionTime);
    }
};

export const verifyNoDisplayIssues = async function (page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
    await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC4_ID2', 'Verifica la presenza di eventuali problemi di visualizzazione o funzionalità', 'Nessun problema riscontrato nella visualizzazione o nell\'utilizzo della dashboard', 'Elementi della dashboard visibili e funzionanti', true, '', executionTime);
    }
};