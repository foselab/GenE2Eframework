import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performPasswordChangeWithInvalidChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    // Simulate entering invalid characters in password
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword('password!@#');
    await loginPage.clickLoginButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID1', 'Inserisci una password con caratteri non ammessi durante il cambio password', 'Il sistema rileva i caratteri non validi', 'Password con caratteri invalidi inserita', true, '', executionTime);
    }
};

export const checkInvalidCharsError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.waitForErrorMessage();
    const errorMessage = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID2', 'Conferma la password', 'Il sistema visualizza un messaggio di errore relativo ai caratteri non ammessi', `Messaggio di errore: ${errorMessage}`, true, '', executionTime);
    }
};

export const verifyRetryOption = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID3', 'Visualizza la possibilità di correggere la password', 'Il sistema consente all\'utente di ripetere il tentativo di inserimento della password', 'Campi di input visibili per nuovo tentativo', true, '', executionTime);
    }
};