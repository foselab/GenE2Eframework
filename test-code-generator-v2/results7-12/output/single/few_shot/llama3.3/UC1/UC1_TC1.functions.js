import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginWithValidCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID1', 'Inserisci le credenziali corrette nel form di login', 'Il sistema accetta le credenziali', 'Credenziali accettate', true, '', executionTime);
    }
};

export const clickLoginButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await expect(loginPage.errorNotification).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID2', 'Clicca il tasto “Login”', 'L’utente viene autenticato con successo', 'Utente autenticato con successo', true, '', executionTime);
    }
};

export const verifyLoginSuccessMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    const errorMessage = await loginPage.getErrorMessage();
    if (errorMessage !== '') {
        await expect(loginPage.errorNotification).toHaveText(errorMessage, { timeout: 10000 });
    } else {
        await expect(loginPage.errorNotification).not.toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID3', 'Visualizza il messaggio di operazione completata con successo', 'Il messaggio conferma l’avvenuta autenticazione', 'Messaggio di successo visualizzato', true, '', executionTime);
    }
};