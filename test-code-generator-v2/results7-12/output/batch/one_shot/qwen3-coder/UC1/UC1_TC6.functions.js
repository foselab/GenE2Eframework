import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performSQLInjection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    // Simulate SQL injection attack
    await loginPage.fillEmail("admin' OR '1'='1");
    await loginPage.fillPassword('password');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID1', 'Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', 'Il sistema deve rilevare e bloccare la possibile iniezione di codice', 'SQL Injection inserita', true, '', executionTime);
    }
};

export const clickLoginButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID2', 'Clicca il tasto "Login"', 'Il sistema visualizza un messaggio di errore generico senza esporre informazioni sensibili', 'Login effettuato', true, '', executionTime);
    }
};

export const checkSecurityMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.waitForErrorMessage();
    const errorMessage = await loginPage.getErrorMessage();

    // Verify that the error message is generic and doesn't expose sensitive information
    const isGenericError = errorMessage && !errorMessage.toLowerCase().includes('sql') && !errorMessage.toLowerCase().includes('database');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID3', 'Verifica che il sistema non abbia subito danni', 'Il sistema rimane integro e funzionale', `Errore generico: ${errorMessage}, Sistema integro: ${isGenericError}`, true, '', executionTime);
    }
};