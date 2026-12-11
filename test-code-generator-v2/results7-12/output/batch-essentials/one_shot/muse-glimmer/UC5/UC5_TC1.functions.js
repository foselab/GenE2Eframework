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
        reporter.addStep('UC5_TC1_ID0', 'Precondizione UC1 - login', 'Utente autenticato', 'Login eseguito', true, '', executionTime);
    }
};

export const openUserMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.clickUserIcon();
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù aperto', true, '', executionTime);
    }
};

export const selectItalian = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.selectItalianLanguage();
    await navbarPage.waitForUserMenu();
    const isActive = await navbarPage.isItalianActive();
    expect(isActive).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID2', 'Seleziona la lingua italiana', 'La selezione viene accettata', 'Lingua italiana attiva', true, '', executionTime);
    }
};

export const verifyItalianPortal = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const isActive = await navbarPage.isItalianActive();
    expect(isActive).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID3', 'Verifica portale in italiano', 'Il portale è completamente tradotto in italiano', 'Lingua italiana confermata', true, '', executionTime);
    }
};