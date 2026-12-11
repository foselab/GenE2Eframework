import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const tryToAccessDashboardWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await page.goto(process.env.E2E_DASHBOARD_URL);
    await expect(sidebarPage.dashboardLink).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID1', 'Tenta di accedere alla dashboard senza login', 'La dashboard non è accessibile', 'Dashboard non accessibile', true, '', executionTime);
    }
};

export const verifyLoginRequired = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(page).toHaveURL(/login/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID2', 'Verifica che sia richiesto il login', 'La pagina di login è visibile', 'Pagina di login visibile', true, '', executionTime);
    }
};