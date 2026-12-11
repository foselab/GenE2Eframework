import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginFromFirstDevice = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID1', 'Accedi al sistema da un dispositivo', 'La sessione viene avviata', 'Icona utente visibile, sessione attiva', true, '', executionTime);
    }
};

export const loginFromSecondDeviceAndLogout = async function(browser, reporter) {
    const startTime = new Date().getTime();
    const secondContext = await browser.newContext();
    const secondPage = await secondContext.newPage();

    const loginPage = new LoginPage(secondPage);
    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const navbarPage = new NavbarPage(secondPage);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    await navbarPage.clickUserIcon();
    await expect(navbarPage.logoutSelection).toBeVisible({ timeout: 10000 });
    await navbarPage.clickLogout();
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    await secondContext.close();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Effettua il login da un altro dispositivo e esegui il logout', 'Il sistema riconosce la richiesta di logout', 'Logout completato dal secondo dispositivo', true, '', executionTime);
    }
};