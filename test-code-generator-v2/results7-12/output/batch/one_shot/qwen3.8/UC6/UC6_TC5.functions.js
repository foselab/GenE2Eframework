import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const loginFromFirstDevice = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID1', 'Accedi al sistema da un dispositivo', 'La sessione viene avviata', 'Icona utente visibile', true, '', executionTime);
    }
};

export const loginFromSecondDeviceAndLogout = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const tab2 = await context.newPage();
    const loginPage2 = new LoginPage(tab2);

    await loginPage2.open();
    await loginPage2.fillEmail(process.env.EMAIL);
    await loginPage2.fillPassword(process.env.PASSWORD);
    await loginPage2.clickLoginButton();
    await loginPage2.waitForAuthentication();

    const navbarPage2 = new NavbarPage(tab2);
    await expect(navbarPage2.userIcon).toBeVisible({ timeout: 10000 });

    await navbarPage2.clickUserIcon();
    await navbarPage2.clickLogout();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Effettua il login da un altro dispositivo e tenta di eseguire il logout', 'Il sistema riconosce la richiesta di logout', 'Logout eseguito dalla seconda scheda', true, '', executionTime);
    }
};