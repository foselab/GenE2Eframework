import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const accessSiteWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID1', 'Accedi al sito senza effettuare il login', 'La pagina di login viene visualizzata', 'Pagina di login visualizzata', true, '', executionTime);
    }
};

export const tryToAccessLogout = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    try {
        await navbarPage.clickUserIcon();
        await navbarPage.clickLogout();
    } catch (error) {
        // Ignore error
    }
    const loginPage = new LoginPage(page);
    await expect(loginPage.page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID2', 'Tenta di accedere alla funzione di logout', 'Il sistema richiede l’autenticazione', 'Autenticazione richiesta', true, '', executionTime);
    }
};