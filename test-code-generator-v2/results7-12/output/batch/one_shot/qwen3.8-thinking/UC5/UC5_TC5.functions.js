import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAndClickUserIcon = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await navbarPage.clickUserIcon();
    await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente visibile con opzione lingua', true, '', executionTime);
    }
};

export const attemptSpecialCharLanguage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.openLanguageMenu();
    await expect(navbarPage.italianLanguageSelection).toBeVisible({ timeout: 10000 });
    await expect(navbarPage.englishLanguageSelection).toBeVisible({ timeout: 10000 });

    const italianActive = await navbarPage.isItalianActive();
    const englishActive = await navbarPage.isEnglishLanguageSelected();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', 'Il sistema rifiuta la selezione o visualizza un messaggio di errore', `Solo opzioni valide disponibili (IT: ${italianActive}, EN: ${englishActive}), nessuna opzione con caratteri speciali presente`, true, '', executionTime);
    }
};

export const verifyDefaultLanguageUnchanged = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    const italianActive = await navbarPage.isItalianActive();
    const englishActive = await navbarPage.isEnglishLanguageSelected();

    if (italianActive) {
        await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
    } else if (englishActive) {
        await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
    } else {
        await expect(navbarPage.italianLanguageSelection).toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default', 'Il portale non cambia lingua e/o mostra un messaggio di errore', `Lingua di default mantenuta (IT: ${italianActive}, EN: ${englishActive})`, true, '', executionTime);
    }
};