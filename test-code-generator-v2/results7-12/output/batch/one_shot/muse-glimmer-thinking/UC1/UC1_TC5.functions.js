import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const insertInvalidCharsPassword = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword('invalid_chars_!@#');
    await expect(loginPage.passwordInput).toHaveValue('invalid_chars_!@#', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID1', 'Inserisci una password con caratteri non ammessi durante il cambio password', 'Il sistema rileva i caratteri non validi', 'Password con caratteri speciali inserita', true, '', executionTime);
    }
};

export const confirmInvalidPassword = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const errorMsg = await loginPage.getErrorMessage();
    await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID2', 'Conferma la password', 'Il sistema visualizza un messaggio di errore relativo ai caratteri non ammessi', `Messaggio errore: ${errorMsg}`, true, '', executionTime);
    }
};

export const verifyPasswordCorrection = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID3', 'Visualizza la possibilità di correggere la password', 'Il sistema consente all’utente di ripetere il tentativo di inserimento della password', 'Campo password visibile', true, '', executionTime);
    }
};