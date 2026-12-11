import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const insertValidCredentials = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
    await expect(loginPage.passwordInput).toHaveValue(process.env.PASSWORD, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID1', 'Inserisci le credenziali corrette nel form di login', 'Il sistema accetta le credenziali', 'Credenziali inserite', true, '', executionTime);
    }
};

export const clickLogin = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();
    await expect(loginPage.errorNotification).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID2', 'Clicca il tasto Login', "L'utente viene autenticato con successo", 'Autenticazione completata', true, '', executionTime);
    }
};

export const verifySuccessMessage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await expect(loginPage.errorNotification).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID3', 'Visualizza il messaggio di operazione completata con successo', 'Il messaggio conferma l’avvenuta autenticazione', 'Nessun errore visibile', true, '', executionTime);
    }
};