import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAsUser = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell\'utente viene visualizzata', 'Icona utente visibile', true, '', executionTime);
    }
};

export const clickUserAndSelectLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await expect(navbarPage.logoutSelection).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID2', 'Clicca sul nome utente e seleziona Logout', 'Il processo di logout inizia', 'Link Logout visibile nel menu', true, '', executionTime);
    }
};

export const confirmLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickLogout();
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l\'intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Icona utente non più visibile', true, '', executionTime);
    }
};