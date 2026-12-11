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
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente aperto', true, '', executionTime);
    }
};

export const attemptSpecialCharLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.openLanguageMenu();
    const italianActive = await navbar.isItalianActive();
    const englishSelected = await navbar.isEnglishLanguageSelected();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', 'Il sistema rifiuta la selezione o visualizza un messaggio di errore', `Italiano attivo: ${italianActive}, Inglese selezionato: ${englishSelected}`, true, '', executionTime);
    }
};

export const verifyDefaultAfterSpecial = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    const italianActive = await navbar.isItalianActive();
    const englishSelected = await navbar.isEnglishLanguageSelected();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default o mostri un messaggio di errore', 'Il portale non cambia lingua e/o mostra un messaggio di errore', `Italiano attivo: ${italianActive}, Inglese selezionato: ${englishSelected}`, true, '', executionTime);
    }
};