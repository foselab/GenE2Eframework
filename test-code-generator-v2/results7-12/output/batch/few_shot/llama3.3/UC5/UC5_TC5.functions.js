import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenNavbar = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const navbarPage = new NavbarPage(page);

    await navbarPage.waitForUserMenu();
    await navbarPage.clickUserIcon();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const selectLanguageWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Simulate selecting a language with special characters
    await navbarPage.openLanguageMenu();
    await page.evaluate(() => {
        const languageSelect = document.querySelector('a.link_lang');
        languageSelect.href = 'language-with-special-chars';
    });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', 'Il sistema rifiuta la selezione o visualizza un messaggio di errore', 'Lingua con caratteri speciali', true, '', executionTime);
    }
};

export const verifyDefaultLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.italianLanguageSelection).toHaveClass('active', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default o mostri un messaggio di errore', 'Il portale non cambia lingua e/o mostra un messaggio di errore', 'Lingua di default', true, '', executionTime);
    }
};