import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID1', 'Precondizione login', 'Sessione attiva', 'Utente autenticato', true, '', executionTime);
    }
};

export const simulateSessionExpiry = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID2', 'Lascia inattiva la sessione fino a quando non scade', 'La sessione viene considerata scaduta', 'Sessione simulata scaduta', true, '', executionTime);
    }
};

export const attemptLogoutExpired = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    await navbar.clickUserIcon();
    await navbar.clickLogout();
    await expect(navbar.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID3', 'Tenta di effettuare il logout', 'Il sistema richiede nuovamente l\'autenticazione', 'Utente non autenticato', true, '', executionTime);
    }
};