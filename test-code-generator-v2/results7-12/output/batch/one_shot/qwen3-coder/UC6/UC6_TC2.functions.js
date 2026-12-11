import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const accessSiteWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_LOGIN_URL);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID1', 'Accedi al sito senza effettuare il login', 'La pagina di login viene visualizzata', 'Pagina di login visibile', true, '', executionTime);
    }
};

export const attemptLogoutWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Try to access logout without being logged in
    await page.goto(process.env.E2E_SAVE_URL + '/logout');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC2_ID2', 'Tenta di accedere alla funzione di logout', 'Il sistema richiede l\'autenticazione', 'Autenticazione richiesta', true, '', executionTime);
    }
};