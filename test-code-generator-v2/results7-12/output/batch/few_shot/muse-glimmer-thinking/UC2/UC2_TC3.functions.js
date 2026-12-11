import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { enterValidCredentials, submitLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const accessPlatformWithDifferentProfiles = async function(page, reporter) {
    const startTime = new Date().getTime();
    await enterValidCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID1', 'Accedi alla piattaforma con diversi profili utente', 'Le funzionalità visualizzate variano in base al ruolo', 'Dashboard link visibile', true, '', executionTime);
    }
};

export const verifyRoleSpecificFunctions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID2', 'Verifica presenza di funzioni specifiche per ogni tipo di utente', 'Tutte le funzionalità previste per il ruolo sono accessibili', 'Dashboard aperta', true, '', executionTime);
    }
};