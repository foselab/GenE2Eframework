import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openNavbarMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù visibile', true, '', executionTime);
    }
};

export const selectEnglishLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.selectEnglishLanguage();
    await expect(navbarPage.englishLanguageSelection).toHaveClass('active', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID2', 'Seleziona la lingua inglese dal menù a tendina', 'La selezione viene accettata', 'Lingua inglese selezionata', true, '', executionTime);
    }
};

export const verifyEnglishLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.isEnglishLanguageSelected()).toBeTruthy({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID3', 'Verifica che il portale sia visualizzato in inglese', 'Il portale è completamente tradotto in inglese', 'Portale in inglese', true, '', executionTime);
    }
};