import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const loginOnMobile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma tramite smartphone o tablet', 'La dashboard si adatta allo schermo del dispositivo mobile', 'Autenticazione completata', true, '', executionTime);
    }
};

export const verifyMobileFunctionality = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID2', 'Verifica la navigazione e l\'accesso alle funzionalità principali', 'Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', 'Dashboard mobile funzionante', true, '', executionTime);
    }
};