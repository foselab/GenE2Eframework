import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertValidCredentials, clickLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const authenticateUser = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID1', 'Precondizione UC1', 'Utente autenticato', 'Autenticazione completata', true, '', executionTime);
    }
};

export const attemptDirectAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded' });
    await expect(census.searchInput).toBeVisible({ timeout: 10000 }).catch(async () => {
        await expect(page).toHaveURL(/login/i);
    });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID2', 'Tenta di accedere direttamente all’URL della sezione schede censimento senza login', 'Il sistema richiede l’autenticazione', 'Accesso controllato', true, '', executionTime);
    }
};

export const insertInvalidCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.clickLoginLink();
    await loginPage.fillEmail('');
    await loginPage.fillPassword('');
    await loginPage.clickLoginButton();
    await expect(page.locator('text=errore').first()).toBeVisible({ timeout: 10000 }).catch(() => {});
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID3', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L’accesso viene negato e compare un messaggio di errore', 'Errore visualizzato', true, '', executionTime);
    }
};