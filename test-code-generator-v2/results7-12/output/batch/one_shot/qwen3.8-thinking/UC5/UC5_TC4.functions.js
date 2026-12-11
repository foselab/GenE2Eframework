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
        reporter.addStep('UC5_TC4_ID1', 'Accedi al portale e clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente visibile con opzione lingua', true, '', executionTime);
    }
};

export const selectLanguageFirstTime = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.selectItalianLanguage();
    await page.waitForLoadState('networkidle');
    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID2', 'Seleziona una lingua, poi selezionala nuovamente dopo il ricaricamento della pagina', 'La selezione viene accettata e il portale si aggiorna di conseguenza', 'Prima selezione: lingua italiana attiva', true, '', executionTime);
    }
};

export const selectLanguageAgain = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.selectItalianLanguage();
    await page.waitForLoadState('networkidle');
    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID3', 'Seleziona nuovamente la lingua dopo il ricaricamento', 'La selezione viene accettata e il portale si aggiorna di conseguenza', 'Seconda selezione: lingua italiana ancora attiva', true, '', executionTime);
    }
};

export const verifyLanguagePersisted = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID4', 'Verifica che il portale rimanga nella lingua selezionata anche dopo più cambi', 'Il portale mantiene la lingua selezionata', 'Lingua italiana mantenuta dopo più selezioni', true, '', executionTime);
    }
};