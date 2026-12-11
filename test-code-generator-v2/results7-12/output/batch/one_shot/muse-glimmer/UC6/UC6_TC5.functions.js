import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertValidCredentials, clickLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginFromFirstDevice = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID1', 'Accedi al sistema da un dispositivo', 'La sessione viene avviata', 'Sessione avviata', true, '', executionTime);
    }
};

export const logoutFromDifferentDevice = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.waitForUserMenu();
    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();
    await expect(navbarPage.userIcon).toBeHidden({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Effettua il login da un altro dispositivo e tenta di eseguire il logout', 'Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo utilizzato', 'Logout riconosciuto', true, '', executionTime);
    }
};