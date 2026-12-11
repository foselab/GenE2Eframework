import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginFromFirstDevice = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID1', 'Accedi al sistema da un dispositivo', 'La sessione viene avviata', 'Utente autenticato sul primo dispositivo', true, '', executionTime);
    }
};

export const loginAndLogoutFromSecondDevice = async function (page, reporter) {
    const startTime = new Date().getTime();

    const browser = page.context().browser();
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();

    await fillCredentials(page2, null);
    await clickLoginButton(page2, null);
    await verifySuccess(page2, null);

    const navbarPage2 = new NavbarPage(page2);
    await expect(navbarPage2.userIcon).toBeVisible({ timeout: 10000 });

    await navbarPage2.clickUserIcon();
    await navbarPage2.clickLogout();

    await expect(navbarPage2.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Effettua il login da un altro dispositivo e tenta di eseguire il logout', 'Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo', 'Logout completato dal secondo dispositivo', true, '', executionTime);
    }
};