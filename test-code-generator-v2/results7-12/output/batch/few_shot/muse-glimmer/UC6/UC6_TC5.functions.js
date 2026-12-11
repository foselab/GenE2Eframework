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
        reporter.addStep('UC6_TC5_ID1', 'Accedi al sistema da un dispositivo', 'La sessione viene avviata', 'Sessione avviata', true, '', executionTime);
    }
};

export const logoutFromDifferentDevice = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const secondPage = await context.newPage();
    await secondPage.goto(process.env.E2E_BASE_URL);
    const navbar2 = new NavbarPage(secondPage);
    await expect(navbar2.userIcon).toBeVisible({ timeout: 10000 });
    await navbar2.waitForUserMenu();
    await navbar2.clickUserIcon();
    await navbar2.clickLogout();
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Effettua il login da un altro dispositivo e tenta di eseguire il logout', 'Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo utilizzato', 'Logout riconosciuto', true, '', executionTime);
    }
};