import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenUserMenu = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await navbarPage.clickUserIcon();
    await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID1', 'Accedi al portale e clicca sul nome utente', 'Il menù appare correttamente', 'Menù utente visibile con opzione lingua', true, '', executionTime);
    }
};

export const selectEnglishLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.selectEnglishLanguage();
    await navbarPage.openLanguageMenu();
    await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID2', 'Seleziona la lingua inglese dal menù a tendina', 'La selezione viene accettata', 'Lingua inglese attiva dopo selezione', true, '', executionTime);
    }
};

export const verifyEnglishPortal = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.openLanguageMenu();
    await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID3', 'Verifica che il portale sia visualizzato in inglese', 'Il portale è completamente tradotto in inglese', 'Lingua inglese confermata attiva', true, '', executionTime);
    }
};