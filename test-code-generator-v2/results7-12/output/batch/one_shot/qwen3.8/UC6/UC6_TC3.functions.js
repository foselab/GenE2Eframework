import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const openMultipleTabs = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const tab2 = await context.newPage();
    await tab2.goto(process.env.E2E_BASE_URL);
    const navbarPage2 = new NavbarPage(tab2);
    await expect(navbarPage2.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID1', 'Apri più schede del browser con la stessa sessione di login', 'Tutte le schede mostrano il contenuto accessibile all’utente', 'Icona utente visibile in entrambe le schede', true, '', executionTime);
    }
};

export const logoutFromOneTab = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID2', 'Effettua il logout da una delle schede', 'Tutte le altre schede non sono più autenticate', 'Logout eseguito dalla prima scheda', true, '', executionTime);
    }
};

export const verifyOtherTabsRequireLogin = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const pages = context.pages();
    const otherPage = pages.find(p => p !== page);

    if (otherPage) {
        const loginPage = new LoginPage(otherPage);
        await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID3', 'Verifica che le altre schede richiedano il login', 'Le altre schede non sono più autenticate', 'Form di login visibile nella seconda scheda', true, '', executionTime);
    }
};