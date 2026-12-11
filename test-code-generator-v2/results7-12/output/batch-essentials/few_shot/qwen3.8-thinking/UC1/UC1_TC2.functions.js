import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const fillWrongCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillEmail('wronguser@example.com');
    await loginPage.fillPassword('wrongpass123');
    await expect(loginPage.emailInput).toHaveValue('wronguser@example.com', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID1', 'Inserisci credenziali errate nel form di login', 'Il sistema rileva le credenziali come non valide', 'Credenziali errate inserite', true, '', executionTime);
    }
};

export const submitWrongLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const message = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID2', 'Clicca il tasto "Login"', "L'utente visualizza un messaggio di errore relativo alle credenziali", message, true, '', executionTime);
    }
};

export const verifyRetryPossible = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.loginButton).toBeEnabled({ timeout: 10000 });
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID3', 'Visualizza la possibilità di riprovare l\'accesso', 'Il sistema consente all\'utente di ripetere il tentativo di login', 'Form di login ancora disponibile', true, '', executionTime);
    }
};