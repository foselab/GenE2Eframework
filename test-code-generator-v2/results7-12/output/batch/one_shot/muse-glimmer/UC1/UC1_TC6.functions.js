import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const insertSqlInjection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.clickLoginLink();
    await loginPage.fillEmail("' OR '1'='1");
    await loginPage.fillPassword('anything');
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID1', 'Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', 'Il sistema deve rilevare e bloccare la possibile iniezione di codice', 'Stringa SQL injection inserita', true, '', executionTime);
    }
};

export const clickLoginSqlInjection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const error = await loginPage.getErrorMessage();
    await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID2', 'Clicca il tasto Login', 'Il sistema visualizza un messaggio di errore generico senza esporre informazioni sensibili', `Errore generico: ${error}`, true, '', executionTime);
    }
};

export const verifySystemIntegrity = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID3', 'Verifica che il sistema non abbia subito danni', 'Il sistema rimane integro e funzionale', 'Login page ancora funzionante', true, '', executionTime);
    }
};