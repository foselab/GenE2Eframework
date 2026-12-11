import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    const navbarPage = new NavbarPage(page);
    await navbarPage.clickUserIcon();
    await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const changeLanguageRepeatedly = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Select Italian
    await navbarPage.selectItalianLanguage();
    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    // Select English
    await navbarPage.selectEnglishLanguage();
    await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    // Select Italian again
    await navbarPage.selectItalianLanguage();
    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID2', 'Seleziona una lingua, poi selezionala nuovamente', 'La selezione viene accettata e il portale si aggiorna', 'Cambi lingua ripetuti accettati', true, '', executionTime);
    }
};

export const verifyLanguagePersistence = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Verify that the last selected language (Italian) is still active
    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID3', 'Verifica che il portale rimanga nella lingua selezionata', 'Il portale mantiene la lingua selezionata', 'Lingua italiana persistente', true, '', executionTime);
    }
};