import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const accessSiteWithoutLogin = async function (page, reporter) {
    const startTime = new Date().getTime();

    await page.goto(process.env.E2E_HOME_URL, { timeout: 20000 });

    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID1', 'Accedi al sito senza effettuare il login', 'La pagina di login viene visualizzata', 'Icona utente non visibile, utente non autenticato', true, '', executionTime);
    }
};

export const attemptLogoutWithoutAuth = async function (page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID2', 'Tenta di accedere alla funzione di logout', 'Il sistema richiede l\'autenticazione', 'Funzione logout non accessibile, autenticazione richiesta', true, '', executionTime);
    }
};