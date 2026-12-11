import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const openMultipleSessions = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const navbarPage = new NavbarPage(page);

    await loginPage.open();
    await loginPage.clickLoginLink();
    await loginPage.fillEmail(process.env.EMAIL);
    await loginPage.fillPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();
    await loginPage.waitForAuthentication();
    
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const page2 = await context.newPage();
    await page2.goto(process.env.E2E_BASE_URL);
    const navbarPage2 = new NavbarPage(page2);
    await expect(navbarPage2.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID1', 'Apri più schede del browser con la stessa sessione di login', 'Tutte le schede mostrano il contenuto accessibile all’utente', 'Sessioni multiple attive', true, '', executionTime);
    }
};

export const logoutFromOneSession = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID2', 'Effettua il logout da una delle schede', 'Tutte le altre schede non sono più autenticate', 'Logout eseguito', true, '', executionTime);
    }
};

export const verifyOtherSessionsInvalidated = async function(page, context, reporter) {
    const startTime = new Date().getTime();
    const pages = context.pages();
    const otherPage = pages.find(p => p !== page);
    
    if (otherPage) {
        const navbarPageOther = new NavbarPage(otherPage);
        await expect(navbarPageOther.userIcon).not.toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID3', 'Verifica lo stato delle altre schede', 'Le altre schede richiedono il login', 'Sessioni invalidate', true, '', executionTime);
    }
};