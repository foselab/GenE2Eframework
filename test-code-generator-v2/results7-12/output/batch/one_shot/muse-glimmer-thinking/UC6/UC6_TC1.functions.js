import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertValidCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async (page, reporter) => {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell’utente viene visualizzata', 'Dashboard visualizzata, user icon visibile', true, '', executionTime);
    }
};

export const clickUserAndLogout = async (page, reporter) => {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.clickUserIcon();
    await navbar.clickLogout();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID2', 'Clicca sul proprio nome utente in alto a destra e seleziona il tasto Logout', 'Il processo di logout inizia', 'Logout avviato', true, '', executionTime);
    }
};

export const verifyLogoutSuccess = async (page, reporter) => {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l’intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'User icon non visibile, disconnessione confermata', true, '', executionTime);
    }
};