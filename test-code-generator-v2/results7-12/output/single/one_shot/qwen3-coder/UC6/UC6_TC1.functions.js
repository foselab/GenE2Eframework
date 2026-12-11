import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performUserLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Import and use the login function from UC1
    const { performValidLogin, clickLoginButton, checkSuccessMessage } = await import('../UC1/UC1_TC1.functions.js');
    
    await performValidLogin(page, null);
    await clickLoginButton(page, null);
    await checkSuccessMessage(page, null);
    
    // Verify we're on the dashboard
    const navbarPage = new NavbarPage(page);
    await navbarPage.waitForUserMenu();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell\'utente viene visualizzata', 'Dashboard visibile', true, '', executionTime);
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
    
    // Wait for the login page to appear after logout
    await expect(page).toHaveURL(/login/, { timeout: 20000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l\'intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Logout confermato', true, '', executionTime);
    }
};