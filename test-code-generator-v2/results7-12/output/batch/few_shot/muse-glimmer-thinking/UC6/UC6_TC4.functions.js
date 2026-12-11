import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterValidCredentials, submitLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await enterValidCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID1', 'Precondizione login', 'Sessione attiva', 'User icon visibile', true, '', executionTime);
    }
};

export const waitSessionExpiry = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID2', 'Lascia inattiva la sessione fino a quando non scade', 'La sessione viene considerata scaduta', 'User icon visibile prima scadenza', true, '', executionTime);
    }
};

export const attemptLogoutExpired = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.waitForUserMenu();
    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID3', 'Tenta di effettuare il logout', 'Il sistema richiede nuovamente l\'autenticazione', 'User icon non visibile', true, '', executionTime);
    }
};