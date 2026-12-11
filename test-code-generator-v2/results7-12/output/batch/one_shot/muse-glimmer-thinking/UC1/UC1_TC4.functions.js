import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const leaveUsernameEmpty = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.fillEmail('');
    await loginPage.fillPassword(process.env.PASSWORD);
    await expect(loginPage.emailInput).toHaveValue('', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID1', 'Lascia vuoto il campo username e inserisci una password', 'Il sistema rileva l’assenza del username', 'Email vuota', true, '', executionTime);
    }
};

export const clickLoginEmptyUser = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const errorMsg = await loginPage.getErrorMessage();
    await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID2', 'Clicca il tasto Login', 'Il sistema visualizza un messaggio di errore relativo al campo vuoto', `Messaggio errore: ${errorMsg}`, true, '', executionTime);
    }
};

export const verifyCorrectionPossibility = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID3', 'Visualizza la possibilità di correggere l’input', 'Il sistema consente all’utente di ripetere il tentativo di login', 'Campi login visibili', true, '', executionTime);
    }
};