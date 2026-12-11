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
        reporter.addStep('UC6_TC3_ID1', 'Precondizione login', 'Sessione attiva', 'Utente autenticato', true, '', executionTime);
    }
};

export const openMultipleTabs = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const secondPage = await context.newPage();
    await secondPage.goto(process.env.E2E_BASE_URL);
    const navbar1 = new NavbarPage(page);
    const navbar2 = new NavbarPage(secondPage);
    await expect(navbar1.userIcon).toBeVisible({ timeout: 10000 });
    await expect(navbar2.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID2', 'Apri più schede del browser con la stessa sessione di login', 'Tutte le schede mostrano il contenuto accessibile all\'utente', 'Due schede autentiche', true, '', executionTime);
    }
    return secondPage;
};

export const logoutFromOneTab = async function(page, secondPage, reporter) {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.waitForUserMenu();
    await navbar.clickUserIcon();
    await navbar.clickLogout();
    const navbar2 = new NavbarPage(secondPage);
    await expect(navbar2.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID3', 'Effettua il logout da una delle schede', 'Tutte le altre schede non sono più autenticate', 'Seconda scheda non autenticata', true, '', executionTime);
    }
};