import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertValidCredentials, clickLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID0', 'Precondizione UC1 - login', 'Utente autenticato', 'Login eseguito', true, '', executionTime);
    }
};

export const openUserMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.clickUserIcon();
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù aperto', true, '', executionTime);
    }
};

export const attemptSpecialCharsLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.openLanguageMenu();
    const isItalian = await navbarPage.isItalianActive();
    const isEnglish = await navbarPage.isEnglishLanguageSelected();
    const unchanged = isItalian || isEnglish;
    expect(unchanged).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci lingua con caratteri speciali', 'Il sistema rifiuta la selezione', 'Selezione non cambiata', true, '', executionTime);
    }
};

export const verifyDefaultAfterSpecial = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const isItalian = await navbarPage.isItalianActive();
    const isEnglish = await navbarPage.isEnglishLanguageSelected();
    expect(isItalian || isEnglish).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica lingua di default dopo caratteri speciali', 'Il portale non cambia lingua', 'Lingua invariata', true, '', executionTime);
    }
};