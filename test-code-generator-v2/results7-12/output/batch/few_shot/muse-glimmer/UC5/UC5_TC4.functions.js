import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    await navbar.clickUserIcon();
    await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente aperto', true, '', executionTime);
    }
};

export const repeatLanguageSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.selectItalianLanguage();
    await navbar.waitForUserMenu();
    await navbar.selectItalianLanguage();
    const active = await navbar.isItalianActive();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID2', 'Seleziona una lingua, poi selezionala nuovamente dopo il ricaricamento della pagina', 'La selezione viene accettata e il portale si aggiorna di conseguenza', `Lingua italiana attiva: ${active}`, true, '', executionTime);
    }
};

export const verifyLanguagePersistence = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    const active = await navbar.isItalianActive();
    if (!active) {
        throw new Error('Lingua non persistente');
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID3', 'Verifica che il portale rimanga nella lingua selezionata anche dopo più cambi', 'Il portale mantiene la lingua selezionata', `Lingua italiana attiva: ${active}`, true, '', executionTime);
    }
};