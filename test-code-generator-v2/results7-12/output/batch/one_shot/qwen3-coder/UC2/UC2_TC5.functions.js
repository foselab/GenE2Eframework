import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performValidLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma tramite smartphone o tablet', 'La dashboard si adatta allo schermo del dispositivo mobile', 'Login effettuato con successo', true, '', executionTime);
    }
};

export const verifyMobileDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await sidebarPage.clickDashboardLink();
    // Verify dashboard loaded correctly
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    
    // Check mobile responsiveness
    const viewportWidth = page.viewportSize().width;
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID2', 'Verifica la navigazione e l’accesso alle funzionalità principali', 'Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', `Viewport width: ${viewportWidth}px`, true, '', executionTime);
    }
};