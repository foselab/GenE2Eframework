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
        reporter.addStep('UC5_TC4_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const step2_repeatLanguageSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.selectItalianLanguage();
    await navbar.waitForUserMenu();
    await navbar.selectItalianLanguage();
    await navbar.waitForUserMenu();
    const isActive = await navbar.isItalianActive();
    await expect(isActive).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID2', 'Seleziona una lingua, poi selezionala nuovamente dopo il ricaricamento della pagina', 'La selezione viene accettata e il portale si aggiorna di conseguenza', `Lingua italiana attiva dopo ripetizione: ${isActive}`, true, '', executionTime);
    }
};

export const step3_verifyLanguagePersisted = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    const isActive = await navbar.isItalianActive();
    await expect(isActive).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID3', 'Verifica che il portale rimanga nella lingua selezionata anche dopo più cambi', 'Il portale mantiene la lingua selezionata', `Lingua italiana attiva: ${isActive}`, true, '', executionTime);
    }
};