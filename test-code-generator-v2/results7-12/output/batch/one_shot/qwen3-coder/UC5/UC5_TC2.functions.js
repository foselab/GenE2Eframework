import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performValidLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = page;

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC1_TC1_ID1', 'Inserisci le credenziali corrette nel form di login', 'Il sistema accetta le credenziali', 'Credenziali inserite correttamente', true, '', executionTime);
    }
};

export const clickUserIcon = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.waitForUserMenu();
    await navbarPage.clickUserIcon();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID1', 'Clicca sul proprio nome utente in alto a destra', 'Il menù appare correttamente', 'Menù utente aperto', true, '', executionTime);
    }
};

export const selectEnglishLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.selectEnglishLanguage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID2', 'Seleziona la lingua inglese dal menù a tendina', 'La selezione viene accettata', 'Lingua inglese selezionata', true, '', executionTime);
    }
};

export const verifyEnglishLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC2_ID3', 'Verifica che il portale sia visualizzato in inglese', 'Il portale è completamente tradotto in inglese', 'Lingua inglese applicata', true, '', executionTime);
    }
};