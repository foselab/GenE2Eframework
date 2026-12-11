import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertCredentials, clickLoginButton, verifySuccessfulAuthentication } from '../UC1/UC1_TC1.functions.js';

export const accessSystemAsRegisteredUser = async function(page, reporter) {
    const startTime = new Date().getTime();

    await insertCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessfulAuthentication(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID1', 'Accedi al sistema come utente registrato', 'La dashboard dell\'utente viene visualizzata', 'Dashboard visualizzata, user icon visibile', true, '', executionTime);
    }
};

export const clickUserAndLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID2', 'Clicca sul proprio nome utente e seleziona Logout', 'Il processo di logout inizia', 'Logout avviato', true, '', executionTime);
    }
};

export const confirmLogoutIntention = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC1_ID3', 'Conferma l\'intenzione di effettuare il logout', 'Un messaggio di successo conferma la disconnessione', 'Utente disconnesso, user icon non visibile', true, '', executionTime);
    }
};