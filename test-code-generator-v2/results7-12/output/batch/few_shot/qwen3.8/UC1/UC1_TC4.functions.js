import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const leaveUsernameEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    // Leave email empty
    await loginPage.fillPassword('SomePassword123!');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID1', 'Lascia vuoto il campo username e inserisci una password', 'Il sistema rileva l\'assenza del username', 'Campo username vuoto', true, '', executionTime);
    }
};

export const clickLoginAndExpectError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForErrorMessage();
    const errorMsg = await loginPage.getErrorMessage();
    
    await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID2', 'Clicca il tasto "Login"', 'Il sistema visualizza un messaggio di errore relativo al campo vuoto', `Messaggio di errore: ${errorMsg}`, true, '', executionTime);
    }
};

export const verifyRetryPossibility = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC4_ID3', 'Visualizza la possibilità di correggere l\'input', 'Il sistema consente all\'utente di ripetere il tentativo di login', 'Form di login ancora visibile', true, '', executionTime);
    }
};