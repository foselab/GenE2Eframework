import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { openAndFillLoginForm, submitLoginForm, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAsRegisteredUser = async function (page, reporter) {
    const startTime = new Date().getTime();

    await openAndFillLoginForm(page, null);
    await submitLoginForm(page, null);
    await verifyAuthenticationSuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accede al sistema come utente registrato', 'La dashboard dell\'utente viene visualizzata', 'Icona utente visibile - autenticazione confermata', true, '', executionTime);
    }
};

export const clickLogoutButton = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID2', 'Clicca sul nome utente e seleziona Logout', 'Il processo di logout inizia', 'Logout selezionato dal menu utente', true, '', executionTime);
    }
};

export const confirmLogout = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l\'intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Icona utente non più visibile - disconnessione confermata', true, '', executionTime);
    }
};