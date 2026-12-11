import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenMultipleTabs = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const context = page.context();
    const page2 = await context.newPage();
    await page2.goto(process.env.E2E_HOME_URL, { timeout: 20000 });

    const navbarPage1 = new NavbarPage(page);
    const navbarPage2 = new NavbarPage(page2);

    await expect(navbarPage1.userIcon).toBeVisible({ timeout: 10000 });
    await expect(navbarPage2.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID1', 'Apri più schede del browser con la stessa sessione di login', 'Tutte le schede mostrano il contenuto accessibile all\'utente', 'Icona utente visibile su entrambe le schede', true, '', executionTime);
    }
};

export const logoutFromOneTab = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID2', 'Effettua il logout da una delle schede', 'Tutte le altre schede non sono più autenticate', 'Logout completato dalla prima scheda', true, '', executionTime);
    }
};

export const verifyOtherTabsLoggedOut = async function (page, reporter) {
    const startTime = new Date().getTime();
    const context = page.context();
    const pages = context.pages();
    const otherPage = pages.find(p => p !== page);

    if (otherPage) {
        const navbarPageOther = new NavbarPage(otherPage);
        await expect(navbarPageOther.userIcon).not.toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID3', 'Verifica che le altre schede non siano più autenticate', 'Tutte le altre schede richiedono login per accedere', 'Icona utente non visibile sulle altre schede', true, '', executionTime);
    }
};