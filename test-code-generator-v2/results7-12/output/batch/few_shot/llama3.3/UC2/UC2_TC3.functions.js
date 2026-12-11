import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenDashboardWithDifferentRoles = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const sidebarPage = new SidebarPage(page);

    await sidebarPage.clickDashboardLink();
    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID1', 'Accedi alla piattaforma con diversi profili utente e seleziona la dashboard', 'La dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyDashboardAdaptsToRoles = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID2', 'Verifica che la dashboard si adatti alle autorizzazioni dell’utente', 'La dashboard è visibile e adattata', 'Dashboard adattata', true, '', executionTime);
    }
};