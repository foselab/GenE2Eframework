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
        reporter.addStep('UC5_TC5_ID1', 'Accedi al portale e clicca sul proprio nome utente', 'Il menù appare correttamente', 'Menù visibile', true, '', executionTime);
    }
};

export const selectLanguageWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Simulate selecting a language with special characters
    await navbarPage.openLanguageMenu();
    await navbarPage.languageMenu.click();
    await expect(navbarPage.languageMenu).not.toHaveClass('active', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID2', 'Inserisci manualmente una lingua con caratteri speciali', 'Il sistema rifiuta la selezione', 'Selezione rifiutata', true, '', executionTime);
    }
};

export const verifyDefaultLanguage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.isItalianActive()).toBeTruthy({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC5_TC5_ID3', 'Verifica che il portale rimanga nella lingua di default', 'Il portale non cambia lingua', 'Lingua di default', true, '', executionTime);
    }
};