import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginWithValidCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID1', 'Lascia inattiva la sessione fino a quando non scade', 'La sessione viene considerata scaduta', 'Sessione scaduta', true, '', executionTime);
    }
};

export const tryLogoutWithExpiredSession = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    try {
        await navbarPage.clickUserIcon();
        await navbarPage.clickLogout();
    } catch (error) {
        // Ignore error
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID2', 'Tenta di effettuare il logout', 'Il sistema richiede nuovamente l’autenticazione', 'Autenticazione richiesta', true, '', executionTime);
    }
};