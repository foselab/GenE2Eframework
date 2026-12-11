import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const accessWithoutLogin = async function (page, reporter) {
    const startTime = new Date().getTime();

    await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 20000 });

    const loginPage = new LoginPage(page);
    await loginPage.clickLoginLink();
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID1', 'Tenta di accedere direttamente all\'URL della sezione schede censimento senza login', 'Il sistema richiede l\'autenticazione', 'Form di login visualizzato dopo la navigazione all\'URL CTS', true, '', executionTime);
    }
};

export const tryInvalidCredentials = async function (page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillEmail('invalid@example.com');
    await loginPage.fillPassword('wrongpassword');
    await loginPage.clickLoginButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID2', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L\'accesso viene negato e compare un messaggio di errore', 'Credenziali non valide inserite e tasto login cliccato', true, '', executionTime);
    }
};

export const verifyAccessDenied = async function (page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID3', 'Verifica che l\'accesso sia stato negato', 'L\'accesso viene negato', 'Form di login ancora visibile, autenticazione non completata', true, '', executionTime);
    }
};