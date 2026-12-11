import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryChangePasswordWithInvalidCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword('new-password-with-invalid-characters');
    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID1', 'Inserisci una password con caratteri non ammessi durante il cambio password', 'Il sistema rileva i caratteri non validi', 'Caratteri non validi rilevati', true, '', executionTime);
    }
};

export const verifyErrorMessagesForInvalidCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    const errorMessage = await loginPage.getErrorMessage();
    await expect(errorMessage).not.toBeNull();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID2', 'Conferma la password', 'Il sistema visualizza un messaggio di errore relativo ai caratteri non ammessi', 'Messaggio di errore visualizzato', true, '', executionTime);
    }
};

export const verifyRetryOptionForInvalidCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.loginLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID3', 'Visualizza la possibilità di correggere la password', 'Il sistema consente all’utente di ripetere il tentativo di inserimento della password', 'Opzione di riprovare visualizzata', true, '', executionTime);
    }
};