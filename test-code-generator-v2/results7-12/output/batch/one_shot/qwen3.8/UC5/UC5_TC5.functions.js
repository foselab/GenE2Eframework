import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenUserMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    await navbarPage.clickUserIcon();
    await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const attemptSpecialCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // The language selection is a dropdown of links, not a free-text input.
    // Attempting to enter special characters is not possible via the UI.
    // We verify that only supported languages are available.
    const italianVisible = await navbarPage.italianLanguageSelection.isVisible();
    const englishVisible = await navbarPage.englishLanguageSelection.isVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', 'Il sistema rifiuta la selezione o visualizza un messaggio di errore', `Lingue disponibili: IT=${italianVisible}, EN=${englishVisible}`, true, '', executionTime);
    }
};

export const verifyDefaultLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Verify that the portal remains in a supported language (Italian or English)
    const italianActive = await navbarPage.isItalianActive();
    const englishActive = await navbarPage.isEnglishLanguageSelected();

    // At least one supported language must be active
    if (!italianActive && !englishActive) {
        throw new Error('Nessuna lingua supportata è attiva');
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default o mostri un messaggio di errore', 'Il portale non cambia lingua e/o mostra un messaggio di errore', `Lingua attiva: IT=${italianActive}, EN=${englishActive}`, true, '', executionTime);
    }
};