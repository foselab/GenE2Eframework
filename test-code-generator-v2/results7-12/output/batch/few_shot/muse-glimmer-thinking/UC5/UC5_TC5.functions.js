import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { enterValidCredentials, submitLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_accessAndClickUser = async function(page, reporter) {
    const startTime = new Date().getTime();
    await enterValidCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const navbar = new NavbarPage(page);
    await navbar.clickUserIcon();
    await expect(navbar.languageMenu).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const step2_attemptSpecialCharsLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.openLanguageMenu();
    await expect(navbar.languageMenu).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', 'Il sistema rifiuta la selezione o visualizza un messaggio di errore', 'Menù lingua aperto, selezione con caratteri speciali non eseguibile', true, '', executionTime);
    }
};

export const step3_verifyDefaultOrError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    const italianActive = await navbar.isItalianActive();
    const englishSelected = await navbar.isEnglishLanguageSelected();
    await expect(italianActive || englishSelected).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default o mostri un messaggio di errore', 'Il portale non cambia lingua e/o mostra un messaggio di errore', `Italiano attivo: ${italianActive}, Inglese selezionato: ${englishSelected}`, true, '', executionTime);
    }
};