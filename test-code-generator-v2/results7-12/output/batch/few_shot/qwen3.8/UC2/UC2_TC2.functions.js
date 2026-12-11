import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const loginAsUnregisteredUser = async function(page, reporter) {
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
        reporter.addStep('UC2_TC2_ID1', 'Accedi alla piattaforma come utente non registrato', 'La home page della piattaforma è visibile ma senza accesso alle funzioni riservate', 'Autenticazione completata', true, '', executionTime);
    }
};

export const attemptDirectDashboardAccess = async function(page, reporter) {
    const startTime = new Date().getTime();

    await page.goto(process.env.E2E_DASHBOARD_URL, { timeout: 20000 });
    await expect(page).toHaveURL(/login|register|auth/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID2', 'Tenta di accedere direttamente alla dashboard tramite URL', 'Viene richiesta la registrazione o il login per procedere', 'Reindirizzato al login', true, '', executionTime);
    }
};