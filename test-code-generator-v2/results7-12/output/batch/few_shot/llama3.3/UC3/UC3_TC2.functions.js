import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryAccessWithoutLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await page.goto(process.env.E2E_CTS_URL);
    await expect(censusSheetPage.searchInput).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID1', 'Tenta di accedere direttamente all’URL della sezione schede censimento senza login', 'Il sistema richiede l’autenticazione', 'Autenticazione richiesta', true, '', executionTime);
    }
};

export const tryLoginWithInvalidCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login('invalid-email', 'invalid-password');
    await expect(loginPage.errorNotification).toContainText('error', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID2', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L’accesso viene negato e compare un messaggio di errore', 'Messaggio di errore visualizzato', true, '', executionTime);
    }
};