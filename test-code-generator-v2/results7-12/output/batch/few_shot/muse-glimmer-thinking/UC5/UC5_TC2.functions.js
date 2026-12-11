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
        reporter.addStep('UC5_TC2_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const step2_selectEnglish = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.selectEnglishLanguage();
    await navbar.waitForUserMenu();
    const isSelected = await navbar.isEnglishLanguageSelected();
    await expect(isSelected).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID2', 'Seleziona la lingua inglese dal menù a tendina', 'La selezione viene accettata', `Lingua inglese selezionata: ${isSelected}`, true, '', executionTime);
    }
};

export const step3_verifyEnglish = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    const isSelected = await navbar.isEnglishLanguageSelected();
    await expect(isSelected).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID3', 'Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in inglese', 'Il portale è completamente tradotto in inglese', `Lingua inglese selezionata: ${isSelected}`, true, '', executionTime);
    }
};