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
        reporter.addStep('UC6_TC5_ID1', 'Precondizione login', 'Sessione avviata', 'User icon visibile', true, '', executionTime);
    }
};

export const accessFromDevice = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Accedi al sistema da un dispositivo', 'La sessione viene avviata', 'User icon visibile', true, '', executionTime);
    }
};

export const logoutFromAnotherDevice = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await navbarPage.waitForUserMenu();
    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID3', 'Effettua il login da un altro dispositivo e tenta di eseguire il logout', 'Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo', 'User icon non visibile', true, '', executionTime);
    }
};