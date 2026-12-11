import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginOnMobile = async function(page, reporter) {
    const startTime = new Date().getTime();

    await page.setViewportSize({ width: 375, height: 667 });
    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma tramite dispositivo mobile', 'La dashboard si adatta allo schermo del dispositivo mobile', 'Autenticazione completata con viewport mobile 375x667', true, '', executionTime);
    }
};

export const verifyMobileAccessibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID2', 'Verifica la navigazione e l\'accesso alle funzionalità principali', 'Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', 'Dashboard accessibile e navigabile su viewport mobile', true, '', executionTime);
    }
};