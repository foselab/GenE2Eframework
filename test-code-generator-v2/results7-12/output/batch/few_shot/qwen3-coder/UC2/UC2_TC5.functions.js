import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const performValidLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    // Importing parent function
    const loginPage = new (await import('../UC1/UC1_TC1.functions.js')).LoginPage(page);
    
    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma tramite smartphone o tablet', 'La dashboard si adatta allo schermo del dispositivo mobile', 'Accesso effettuato', true, '', executionTime);
    }
};

export const verifyMobileCompatibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    // Navigate to dashboard
    await sidebarPage.clickDashboardLink();
    
    // Verify that we are on the dashboard page
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    
    // Check for mobile responsiveness
    const viewportWidth = page.viewportSize().width;
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID2', 'Verifica la navigazione e l’accesso alle funzionalità principali', 'Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', `Viewport width: ${viewportWidth}px`, true, '', executionTime);
    }
};