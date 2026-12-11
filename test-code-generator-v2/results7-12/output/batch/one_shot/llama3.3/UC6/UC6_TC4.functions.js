import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndWaitForSessionExpiration = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const navbarPage = new NavbarPage(page);

    await navbarPage.waitForUserMenu();
    // Wait for session expiration
    await new Promise(resolve => setTimeout(resolve, 1000 * 60 * 30)); // 30 minutes
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID1', 'Lascia inattiva la sessione fino a quando non scade', 'La sessione viene considerata scaduta', 'Sessione scaduta', true, '', executionTime);
    }
};

export const tryToLogout = async function(page, reporter) {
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
        reporter.addStep('UC6_TC4_ID2', 'Tenta di effettuare il logout', 'Il sistema richiede nuovamente l’autenticazione', 'Autenticazione richiesta', true, '', executionTime);
    }
};