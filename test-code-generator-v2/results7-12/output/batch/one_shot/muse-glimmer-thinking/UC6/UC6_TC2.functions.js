import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const accessSiteWithoutLogin = async (page, reporter) => {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_BASE_URL);
    const loginPage = new LoginPage(page);
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID1', 'Accedi al sito senza effettuare il login', 'La pagina di login viene visualizzata', 'Pagina di login visibile', true, '', executionTime);
    }
};

export const attemptLogout = async (page, reporter) => {
    const startTime = new Date().getTime();
    const navbar = new NavbarPage(page);
    await expect(navbar.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID2', 'Tenta di accedere alla funzione di logout', 'Il sistema richiede l’autenticazione', 'User icon non visibile, autenticazione richiesta', true, '', executionTime);
    }
};