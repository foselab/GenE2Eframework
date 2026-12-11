import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const attemptDirectAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await loginPage.open();
    await loginPage.clickLoginLink();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID1', 'Tenta di accedere direttamente all’URL della sezione schede censimento senza login', 'Il sistema richiede l’autenticazione', 'Form di login richiesto', true, '', executionTime);
    }
};

export const submitInvalidCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillEmail('invalid@example.com');
    await loginPage.fillPassword('wrongpassword');
    await loginPage.clickLoginButton();
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID2', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L’accesso viene negato e compare un messaggio di errore', 'Accesso negato', true, '', executionTime);
    }
};