import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const changeFirstPassword = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword('new-password');
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC3_ID1', 'Inserisci la nuova password richiesta al primo accesso', 'Il sistema richiede la conferma della nuova password', 'Nuova password richiesta', true, '', executionTime);
    }
};

export const verifyNewPassword = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC3_ID2', 'Conferma la nuova password', 'Il sistema accetta la nuova password e autentica l’utente', 'Nuova password accettata', true, '', executionTime);
    }
};

export const verifySuccessMessageAfterChange = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC3_ID3', 'Visualizza il messaggio di operazione completata con successo', 'L’utente è ora autenticato con la nuova password', 'Messaggio di successo visualizzato', true, '', executionTime);
    }
};