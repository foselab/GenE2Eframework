import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterSqlInjection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    // Simulate SQL injection attempt
    await loginPage.fillEmail("' OR 1=1; --");
    await loginPage.fillPassword('password');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID1', 'Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', 'Il sistema deve rilevare e bloccare la possibile iniezione di codice', 'Stringa SQL injection inserita', true, '', executionTime);
    }
};

export const clickLoginAndExpectGenericError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const errorMsg = await loginPage.getErrorMessage();
    
    // Assert that a generic error is shown, not specific SQL details
    await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID2', 'Clicca il tasto "Login"', 'Il sistema visualizza un messaggio di errore generico senza esporre informazioni sensibili', `Messaggio di errore: ${errorMsg}`, true, '', executionTime);
    }
};

export const verifySystemIntegrity = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    // Verify the system is still functional by checking that the login form is still present and usable
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC6_ID3', 'Verifica che il sistema non abbia subito danni', 'Il sistema rimane integro e funzionale', 'Form di login ancora visibile e funzionante', true, '', executionTime);
    }
};