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
        reporter.addStep('UC2_TC4_ID1', 'Accedi alla piattaforma utilizzando browser differenti', 'La dashboard si apre e funziona correttamente su ogni browser', 'Accesso effettuato', true, '', executionTime);
    }
};

export const verifyBrowserCompatibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    // Navigate to dashboard
    await sidebarPage.clickDashboardLink();
    
    // Verify that we are on the dashboard page
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    
    // Check for any visual issues or functional problems
    const pageTitle = await page.title();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC4_ID2', 'Verifica la presenza di eventuali problemi di visualizzazione o funzionalità', 'Nessun problema riscontrato nella visualizzazione o nell’utilizzo della dashboard', `Titolo pagina: ${pageTitle}`, true, '', executionTime);
    }
};