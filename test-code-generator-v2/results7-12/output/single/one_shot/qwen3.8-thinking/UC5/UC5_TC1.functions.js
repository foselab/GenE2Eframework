import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { openAndFillLoginForm, submitLoginForm, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginToPortal = async function (page, reporter) {
    const startTime = new Date().getTime();

    await openAndFillLoginForm(page, null);
    await submitLoginForm(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID0', 'Accede al portale', 'Autenticazione completata', 'Login eseguito con successo', true, '', executionTime);
    }
};

export const clickUserMenu = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID1', 'Clicca sul nome utente in alto a destra', 'Il menù appare correttamente', 'Menù lingua visibile', true, '', executionTime);
    }
};

export const selectItalian = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.selectItalianLanguage();
    await page.waitForLoadState('networkidle');
    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID2', 'Seleziona la lingua italiana dal menù a tendina', 'La selezione viene accettata', 'Lingua italiana selezionata con successo', true, '', executionTime);
    }
};

export const verifyItalianPortal = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID3', 'Verifica che il portale sia visualizzato in italiano', 'Il portale è completamente tradotto in italiano', 'Lingua italiana attiva sul portale', true, '', executionTime);
    }
};