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
        reporter.addStep('UC5_TC2_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente aperto', true, '', executionTime);
    }
};

export const selectEnglishLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.selectEnglishLanguage();
    const selected = await navbar.isEnglishLanguageSelected();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID2', 'Seleziona la lingua inglese dal menù a tendina', 'La selezione viene accettata', `Lingua inglese selezionata: ${selected}`, true, '', executionTime);
    }
};

export const verifyEnglishPortal = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    const selected = await navbar.isEnglishLanguageSelected();
    if (!selected) {
        throw new Error('Lingua inglese non selezionata');
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID3', 'Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in inglese', 'Il portale è completamente tradotto in inglese', `Lingua inglese selezionata: ${selected}`, true, '', executionTime);
    }
};