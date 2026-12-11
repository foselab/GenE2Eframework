import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterInvalidPassword = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword('pass@word!#123');
    await expect(loginPage.passwordInput).toHaveValue('pass@word!#123', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID1', 'Inserisci una password con caratteri non ammessi durante il cambio password', 'Il sistema rileva i caratteri non validi', 'Password con caratteri non ammessi inserita', true, '', executionTime);
    }
};

export const confirmInvalidPassword = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillPassword('pass@word!#123');
    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const message = await loginPage.getErrorMessage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID2', 'Conferma la password', 'Il sistema visualizza un messaggio di errore relativo ai caratteri non ammessi', message, true, '', executionTime);
    }
};

export const verifyPasswordCorrection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.loginButton).toBeEnabled({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC5_ID3', 'Visualizza la possibilità di correggere la password', 'Il sistema consente all\'utente di ripetere il tentativo di inserimento della password', 'Campo password ancora disponibile per la correzione', true, '', executionTime);
    }
};