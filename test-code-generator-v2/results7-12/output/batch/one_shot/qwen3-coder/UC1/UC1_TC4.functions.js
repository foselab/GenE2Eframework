import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const leaveUsernameEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    // Leave email field empty
    await loginPage.fillPassword('validpassword123');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID1', 'Lascia vuoto il campo username e inserisci una password', 'Il sistema rileva l\'assenza del username', 'Password inserita, email lasciata vuota', true, '', executionTime);
    }
};

export const clickLoginButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID2', 'Clicca il tasto "Login"', 'Il sistema visualizza un messaggio di errore relativo al campo vuoto', 'Login effettuato', true, '', executionTime);
    }
};

export const checkErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.waitForErrorMessage();
    const errorMessage = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID3', 'Visualizza la possibilità di correggere l\'input', 'Il sistema consente all\'utente di ripetere il tentativo di login', `Errore visualizzato: ${errorMessage}`, true, '', executionTime);
    }
};