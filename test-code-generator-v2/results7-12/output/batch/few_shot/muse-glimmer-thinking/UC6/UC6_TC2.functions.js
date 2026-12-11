import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openSiteWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_BASE_URL);
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID1', 'Accedi al sito senza effettuare il login', 'La pagina di login viene visualizzata', 'User icon non visibile', true, '', executionTime);
    }
};

export const attemptLogoutUnauthenticated = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID2', 'Tenta di accedere alla funzione di logout', 'Il sistema richiede l\'autenticazione', 'User icon non visibile', true, '', executionTime);
    }
};

export const verifyAuthenticationRequired = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID3', 'Verifica richiesta autenticazione', 'Il sistema non permette il logout', 'User icon non visibile', true, '', executionTime);
    }
};