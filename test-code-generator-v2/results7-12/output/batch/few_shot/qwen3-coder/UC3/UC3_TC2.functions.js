import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const accessCtsWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    await page.goto(process.env.E2E_CTS_URL);
    
    // Check that we are on the login page
    const loginPage = new LoginPage(page);
    await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID1', 'Tenta di accedere direttamente all\'URL della sezione schede censimento senza login', 'Il sistema richiede l\'autenticazione', 'Autenticazione richiesta', true, '', executionTime);
    }
};

export const attemptInvalidLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    const loginPage = new LoginPage(page);
    
    // Try to login with invalid credentials
    await loginPage.login('invalid@example.com', 'wrongpassword');
    
    // Wait for error message or similar feedback
    await expect(loginPage.errorMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID2', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L\'accesso viene negato e compare un messaggio di errore', 'Messaggio di errore visibile', true, '', executionTime);
    }
};