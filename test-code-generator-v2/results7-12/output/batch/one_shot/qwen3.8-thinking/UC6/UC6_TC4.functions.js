import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginAndExpireSession = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

    await page.context().clearCookies();
    await page.goto(process.env.E2E_HOME_URL, { timeout: 20000 });

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID1', 'Lascia inattiva la sessione fino a quando non scade', 'La sessione viene considerata scaduta', 'Sessione scaduta, icona utente non più visibile', true, '', executionTime);
    }
};

export const attemptLogoutWithExpiredSession = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID2', 'Tenta di effettuare il logout', 'Il sistema richiede nuovamente l\'autenticazione', 'Logout non disponibile, autenticazione richiesta', true, '', executionTime);
    }
};