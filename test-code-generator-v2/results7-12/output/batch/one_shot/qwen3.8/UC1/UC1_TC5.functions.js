import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterInvalidPasswordChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    // Simulate password change scenario with invalid characters
    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    // Use a password with potentially invalid characters (e.g., special chars not allowed)
    await loginPage.fillPassword("Invalid!@#$%^&*()");

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID1', 'Inserisci una password con caratteri non ammessi durante il cambio password', 'Il sistema rileva i caratteri non validi', 'Password con caratteri non validi inserita', true, '', executionTime);
    }
};

export const confirmPasswordAndExpectError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const errorMessage = await loginPage.getErrorMessage();
    
    expect(errorMessage.length).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID2', 'Conferma la password', 'Il sistema visualizza un messaggio di errore relativo ai caratteri non ammessi', `Messaggio di errore: ${errorMessage}`, true, '', executionTime);
    }
};

export const verifyCorrectionPossibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    // The form should still be visible to allow correction
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID3', 'Visualizza la possibilità di correggere la password', 'Il sistema consente all’utente di ripetere il tentativo di inserimento della password', 'Form di login ancora visibile', true, '', executionTime);
    }
};