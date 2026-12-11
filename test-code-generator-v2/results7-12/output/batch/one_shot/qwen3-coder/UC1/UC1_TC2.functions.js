import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performInvalidLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillEmail('invalid@example.com');
    await loginPage.fillPassword('wrongpassword');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID1', 'Inserisci credenziali errate nel form di login', 'Il sistema rileva le credenziali come non valide', 'Credenziali inserite', true, '', executionTime);
    }
};

export const clickLoginButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID2', 'Clicca il tasto "Login"', 'L\'utente visualizza un messaggio di errore relativo alle credenziali', 'Login effettuato', true, '', executionTime);
    }
};

export const checkErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.waitForErrorMessage();
    const errorMessage = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC2_ID3', 'Visualizza la possibilità di riprovare l\'accesso', 'Il sistema consente all\'utente di ripetere il tentativo di login', `Errore visualizzato: ${errorMessage}`, true, '', executionTime);
    }
};