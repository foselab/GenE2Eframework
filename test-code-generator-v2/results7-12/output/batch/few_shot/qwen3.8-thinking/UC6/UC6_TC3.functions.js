import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenMultipleTabs = async function(page, context, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    const secondPage = await context.newPage();
    await secondPage.goto(process.env.E2E_BASE_URL, { timeout: 20000 });
    const secondNavbar = new NavbarPage(secondPage);
    await expect(secondNavbar.userIcon).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID1', 'Apri più schede del browser con la stessa sessione', 'Tutte le schede mostrano il contenuto accessibile', 'Icona utente visibile in entrambe le schede', true, '', executionTime);
    }
    return secondPage;
};

export const logoutFromOneTab = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await expect(navbarPage.logoutSelection).toBeVisible({ timeout: 10000 });
    await navbarPage.clickLogout();
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID2', 'Effettua il logout da una delle schede', 'Il logout viene completato', 'Icona utente non più visibile nella scheda', true, '', executionTime);
    }
};

export const verifyOtherTabsLoggedOut = async function(secondPage, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(secondPage);

    await secondPage.goto(process.env.E2E_BASE_URL, { timeout: 20000 });
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID3', 'Verifica che le altre schede non siano più autenticate', 'Le altre schede richiedono il login', 'Form di login visibile nella seconda scheda', true, '', executionTime);
    }
};