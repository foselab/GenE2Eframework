import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenMultipleTabs = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const navbarPage = new NavbarPage(page);

    await navbarPage.waitForUserMenu();
    // Open multiple tabs
    const tabs = [];
    for (let i = 0; i < 2; i++) {
        tabs.push(await page.context().newPage());
        await tabs[i].goto(process.env.E2E_BASE_URL);
    }
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID1', 'Apri più schede del browser con la stessa sessione di login', 'Tutte le schede mostrano il contenuto accessibile all’utente', 'Schede aperte', true, '', executionTime);
    }
    return tabs;
};

export const logoutFromOneTab = async function(page, tabs, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await navbarPage.clickUserIcon();
    await navbarPage.clickLogout();
    const loginPage = new LoginPage(page);
    await expect(loginPage.page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC3_ID2', 'Effettua il logout da una delle schede', 'Tutte le altre schede non sono più autenticate e richiedono login per accedere', 'Logout avviato', true, '', executionTime);
    }
    // Check other tabs
    for (const tab of tabs) {
        await tab.reload();
        await expect(tab).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
    }
};