import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndOpenUserMenu = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const navbarPage = new NavbarPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await navbarPage.waitForUserMenu();
    await navbarPage.clickUserIcon();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù utente visibile', true, '', executionTime);
    }
};

export const selectItalianLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.openLanguageMenu();
    await navbarPage.selectItalianLanguage();
    await expect(navbarPage.italianLanguageSelection).toHaveClass('active', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID2', 'Seleziona la lingua italiana dal menù a tendina', 'La selezione viene accettata', 'Lingua italiana selezionata', true, '', executionTime);
    }
};

export const verifyPageIsInItalian = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.languageMenu).toHaveText('Italiano', { timeout: 10000 });
    const isItalianActive = await navbarPage.isItalianActive();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC1_ID3', 'Verifica che il portale sia visualizzato in italiano', 'Il portale è completamente tradotto in italiano', `Lingua italiana attiva: ${isItalianActive}`, true, '', executionTime);
    }
};