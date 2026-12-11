import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const loginOnBrowser = async function(page, reporter) {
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
        reporter.addStep('UC2_TC4_ID1', 'Accedi alla piattaforma utilizzando browser differenti', 'La dashboard si apre e funziona correttamente su ogni browser', 'Autenticazione completata', true, '', executionTime);
    }
};

export const verifyDashboardCompatibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC4_ID2', 'Verifica la presenza di eventuali problemi di visualizzazione o funzionalità', 'Nessun problema riscontrato nella visualizzazione o nell\'utilizzo della dashboard', 'Dashboard funzionante', true, '', executionTime);
    }
};