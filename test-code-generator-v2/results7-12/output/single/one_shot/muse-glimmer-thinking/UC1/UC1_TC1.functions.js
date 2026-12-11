import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const insertCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID1', 'Inserisci le credenziali corrette nel form di login', 'Il sistema accetta le credenziali', `Email inserita: ${process.env.EMAIL}`, true, '', executionTime);
    }
};

export const clickLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID2', 'Clicca il tasto “Login”', 'L’utente viene autenticato con successo', 'Autenticazione completata, user icon visibile', true, '', executionTime);
    }
};

export const verifySuccessMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID3', 'Visualizza il messaggio di operazione completata con successo', 'Il messaggio conferma l’avvenuta autenticazione', 'User icon visibile conferma autenticazione', true, '', executionTime);
    }
};