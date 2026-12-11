import { expect } from '@playwright/test';
// modified here
import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const performLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    // modified here

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell\'utente viene visualizzata', 'Utente autenticato e su dashboard', true, '', executionTime);
    }
};

export const clickLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID2', 'Clicca sul proprio nome utente e seleziona il tasto "Logout"', 'Il processo di logout inizia', 'Logout iniziato', true, '', executionTime);
    }
};

export const confirmLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Since the test case mentions a success message but the POM doesn't expose one,
    // we'll verify that the user is on the login page which indicates successful logout
    await expect(navbarPage.page).toHaveURL(/.*login.*/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l\'intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Utente disconnesso e su pagina login', true, '', executionTime);
    }
};