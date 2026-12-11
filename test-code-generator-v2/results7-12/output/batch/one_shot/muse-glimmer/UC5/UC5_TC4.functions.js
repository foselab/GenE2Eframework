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
        reporter.addStep('UC5_TC4_ID0', 'Precondizione UC1 - login', 'Utente autenticato', 'Login eseguito', true, '', executionTime);
    }
};

export const openUserMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.clickUserIcon();
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù aperto', true, '', executionTime);
    }
};

export const repeatLanguageSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.selectItalianLanguage();
    await navbarPage.waitForUserMenu();
    await navbarPage.selectItalianLanguage();
    await navbarPage.waitForUserMenu();
    const isActive = await navbarPage.isItalianActive();
    expect(isActive).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID2', 'Seleziona lingua e ripeti selezione', 'La selezione viene accettata', 'Selezione ripetuta accettata', true, '', executionTime);
    }
};

export const verifyLanguagePersisted = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const isActive = await navbarPage.isItalianActive();
    expect(isActive).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC4_ID3', 'Verifica persistenza lingua', 'Il portale mantiene la lingua selezionata', 'Lingua mantenuta', true, '', executionTime);
    }
};