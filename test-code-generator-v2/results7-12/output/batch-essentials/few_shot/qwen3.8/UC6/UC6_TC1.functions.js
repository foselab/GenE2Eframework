import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const loginAsRegisteredUser = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const navbarPage = new NavbarPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();
    
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell’utente viene visualizzata', 'Utente autenticato', true, '', executionTime);
    }
};

export const initiateLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID2', 'Clicca sul proprio nome utente e seleziona Logout', 'Il processo di logout inizia', 'Logout avviato', true, '', executionTime);
    }
};

export const confirmLogoutSuccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l’intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Utente disconnesso', true, '', executionTime);
    }
};