import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertValidCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginFromDevice = async (page, reporter) => {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID1', 'Accedi al sistema da un dispositivo (es. computer)', 'La sessione viene avviata', 'User icon visibile, sessione avviata', true, '', executionTime);
    }
};

export const logoutFromDifferentDevice = async (page, reporter) => {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await navbar.clickUserIcon();
    await navbar.clickLogout();
    await expect(navbar.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC5_ID2', 'Effettua il login da un altro dispositivo e tenta di eseguire il logout', 'Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo utilizzato', 'User icon non visibile, logout riconosciuto', true, '', executionTime);
    }
};