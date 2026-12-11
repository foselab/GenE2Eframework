import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { enterValidCredentials, submitLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const accessPlatformViaMobile = async function(page, reporter) {
    const startTime = new Date().getTime();
    await enterValidCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma tramite smartphone o tablet', 'La dashboard si adatta allo schermo del dispositivo mobile', 'Dashboard link visibile', true, '', executionTime);
    }
};

export const verifyNavigationOnMobile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID2', 'Verifica la navigazione e l’accesso alle funzionalità principali', 'Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', 'Dashboard aperta su mobile', true, '', executionTime);
    }
};