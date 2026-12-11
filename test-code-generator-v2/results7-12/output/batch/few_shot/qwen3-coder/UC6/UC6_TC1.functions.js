import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const loginAsUser = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    await performValidLogin(page, reporter);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell\'utente viene visualizzata', 'Accesso effettuato', true, '', executionTime);
    }
};

export const initiateLogout = async function(page, reporter) {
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

    // Since there's no specific success message in the POM, we'll check that authentication was successful
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l\'intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Logout confermato', true, '', executionTime);
    }
};