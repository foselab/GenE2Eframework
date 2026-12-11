import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickDashboardLink();
    await expect(sidebarPage.page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID1', 'Accedi alla piattaforma come utente registrato e apri la dashboard', 'La dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyDashboardOpened = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID2', 'Verifica che la dashboard sia stata aperta correttamente', 'La dashboard è visibile', 'Dashboard visibile', true, '', executionTime);
    }
};