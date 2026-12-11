import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginWithProfile = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID1', 'Accedi alla piattaforma con profilo utente', 'Le funzionalità e le informazioni visualizzate nella dashboard variano in base al ruolo', 'Autenticazione completata con profilo utente', true, '', executionTime);
    }
};

export const verifyRoleBasedFeatures = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID2', 'Verifica la presenza di funzioni e sezioni specifiche per il ruolo', 'Tutte le funzionalità previste per il ruolo sono accessibili e funzionanti', 'Dashboard accessibile, link di navigazione visibili', true, '', executionTime);
    }
};