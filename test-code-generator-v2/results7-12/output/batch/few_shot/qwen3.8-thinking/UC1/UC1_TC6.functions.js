import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterSqlInjection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillEmail("'; DROP TABLE users; --");
    await loginPage.fillPassword(process.env.PASSWORD);
    await expect(loginPage.emailInput).toHaveValue("'; DROP TABLE users; --", { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID1', 'Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', 'Il sistema deve rilevare e bloccare la possibile iniezione di codice', 'Stringa SQL injection inserita nel campo username', true, '', executionTime);
    }
};

export const submitSqlInjection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const message = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID2', 'Clicca il tasto "Login"', 'Il sistema visualizza un messaggio di errore generico senza esporre informazioni sensibili', message, true, '', executionTime);
    }
};

export const verifySystemIntegrity = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.loginButton).toBeEnabled({ timeout: 10000 });
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID3', 'Verifica che il sistema non abbia subito danni', 'Il sistema rimane integro e funzionale', 'Form di login ancora funzionante e accessibile', true, '', executionTime);
    }
};