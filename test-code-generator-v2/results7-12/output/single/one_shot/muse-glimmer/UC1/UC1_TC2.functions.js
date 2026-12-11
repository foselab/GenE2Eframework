import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openLoginForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID1', 'Apre il form di login', 'Utente non autenticato', 'Form di login visibile', true, '', executionTime);
    }
};

export const enterWrongCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    const wrongEmail = 'invalid@example.com';
    const wrongPassword = 'invalidPassword';

    await loginPage.fillEmail(wrongEmail);
    await loginPage.fillPassword(wrongPassword);
    await expect(loginPage.emailInput).toHaveValue(wrongEmail, { timeout: 10000 });
    await expect(loginPage.passwordInput).toHaveValue(wrongPassword, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID2', 'Inserisci credenziali errate nel form di login', 'Il sistema rileva le credenziali come non valide', `Email inserita: ${wrongEmail}`, true, '', executionTime);
    }
};

export const submitLoginAndShowError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
    const errorText = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID3', 'Clicca il tasto Login', "L'utente visualizza un messaggio di errore relativo alle credenziali", `Messaggio errore: ${errorText}`, true, '', executionTime);
    }
};

export const verifyRetryPossible = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID4', 'Visualizza la possibilità di riprovare l’accesso', 'Il sistema consente all’utente di ripetere il tentativo di login', 'Campi di login ancora visibili', true, '', executionTime);
    }
};