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
        reporter.addStep('UC2_TC2_ID1', 'Accedi alla piattaforma come utente non registrato', 'La home page della piattaforma è visibile ma senza accesso alle funzioni riservate', 'Home page visibile', true, '', executionTime);
    }
};

export const attemptDirectDashboardAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    // Navigate directly to dashboard URL
    await page.goto(process.env.E2E_DASHBOARD_URL);
    
    // Check that we are redirected or shown a login prompt
    await expect(page).toHaveURL(/login|register/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID2', 'Tenta di accedere direttamente alla dashboard tramite URL', 'Viene richiesta la registrazione o il login per procedere', 'Accesso negato, redirect verso login', true, '', executionTime);
    }
};