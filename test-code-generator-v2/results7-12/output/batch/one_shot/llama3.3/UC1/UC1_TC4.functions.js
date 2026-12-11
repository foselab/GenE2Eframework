import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryLoginWithEmptyUsername = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID1', 'Lascia vuoto il campo username e inserisci una password', 'Il sistema rileva l’assenza del username', 'Assenza di username rilevata', true, '', executionTime);
    }
};

export const verifyErrorMessagesForEmptyUsername = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    const errorMessage = await loginPage.getErrorMessage();
    await expect(errorMessage).not.toBeNull();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID2', 'Clicca il tasto “Login”', 'Il sistema visualizza un messaggio di errore relativo al campo vuoto', 'Messaggio di errore visualizzato', true, '', executionTime);
    }
};

export const verifyRetryOptionForEmptyUsername = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.loginLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID3', 'Visualizza la possibilità di correggere l’input', 'Il sistema consente all’utente di ripetere il tentativo di login', 'Opzione di riprovare visualizzata', true, '', executionTime);
    }
};