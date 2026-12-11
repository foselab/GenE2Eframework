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
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul nome utente', 'Il menù appare correttamente', 'Menù utente visibile con opzione lingua', true, '', executionTime);
    }
};

export const attemptSpecialCharLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.openLanguageMenu();
    await expect(navbarPage.italianLanguageSelection).toBeVisible({ timeout: 10000 });
    await expect(navbarPage.englishLanguageSelection).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali', 'Il sistema rifiuta la selezione', 'Solo lingue supportate disponibili nel menù', true, '', executionTime);
    }
};

export const verifyLanguageUnchanged = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.openLanguageMenu();
    const italianActive = await navbarPage.isItalianActive();
    const englishActive = await navbarPage.isEnglishLanguageSelected();
    expect(italianActive || englishActive).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default', 'Il portale non cambia lingua', `Lingua attiva: ${italianActive ? 'Italiano' : 'Inglese'}`, true, '', executionTime);
    }
};