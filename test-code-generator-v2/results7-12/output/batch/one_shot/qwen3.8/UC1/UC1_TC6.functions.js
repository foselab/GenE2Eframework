import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterSQLInjectionAttempt = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    // Simulate SQL injection attempt in username field
    await loginPage.fillEmail("' OR 1=1; --");
    await loginPage.fillPassword("AnyPassword123!");

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID1', 'Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', 'Il sistema deve rilevare e bloccare la possibile iniezione di codice', 'Tentativo di SQL injection inserito', true, '', executionTime);
    }
};

export const clickLoginAndExpectGenericError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const errorMessage = await loginPage.getErrorMessage();
    
    // Assert that an error message is present and does not expose sensitive info
    expect(errorMessage.length).toBeGreaterThan(0);
    // Check that the error message does not contain typical SQL error keywords
    expect(errorMessage.toLowerCase()).not.toContain("sql");
    expect(errorMessage.toLowerCase()).not.toContain("syntax error");

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID2', 'Clicca il tasto "Login"', 'Il sistema visualizza un messaggio di errore generico senza esporre informazioni sensibili', `Messaggio di errore generico: ${errorMessage}`, true, '', executionTime);
    }
};

export const verifySystemIntegrity = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    // Verify that the system is still functional by checking that the login form is still accessible
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID3', 'Verifica che il sistema non abbia subito danni', 'Il sistema rimane integro e funzionale', 'Sistema ancora funzionante', true, '', executionTime);
    }
};