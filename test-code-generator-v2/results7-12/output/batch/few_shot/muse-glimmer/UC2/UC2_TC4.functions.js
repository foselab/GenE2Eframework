import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC4_ID1', 'Accedi alla piattaforma utilizzando browser differenti', 'La dashboard si apre e funziona correttamente', 'Login completato', true, '', executionTime);
    }
};

export const verifyBrowserCompatibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC4_ID2', 'Verifica presenza di eventuali problemi di visualizzazione', 'Nessun problema riscontrato', 'Dashboard visualizzata', true, '', executionTime);
    }
};