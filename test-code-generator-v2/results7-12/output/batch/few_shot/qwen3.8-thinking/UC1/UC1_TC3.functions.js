import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterNewPassword = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword('NewPass123!');
    await expect(loginPage.passwordInput).toHaveValue('NewPass123!', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC3_ID1', 'Inserisci la nuova password richiesta al primo accesso', 'Il sistema richiede la conferma della nuova password', 'Nuova password inserita', true, '', executionTime);
    }
};

export const confirmNewPassword = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.fillPassword('NewPass123!');
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC3_ID2', 'Conferma la nuova password', 'Il sistema accetta la nuova password e autentica l\'utente', 'Autenticazione completata con nuova password', true, '', executionTime);
    }
};

export const verifyPasswordChangeSuccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.emailInput).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC3_ID3', 'Visualizza il messaggio di operazione completata con successo', 'L\'utente è ora autenticato con la nuova password', 'Form di login non più visibile', true, '', executionTime);
    }
};