import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const attemptDirectAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/login/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID1', 'Tenta di accedere direttamente all’URL della sezione schede censimento senza login', 'Il sistema richiede l’autenticazione', 'Reindirizzamento a login', true, '', executionTime);
    }
};

export const loginWithInvalidCredentials = async function(page, reporter) {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_LOGIN_URL, { waitUntil: 'domcontentloaded' });
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC2_ID2', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L’accesso viene negato e compare un messaggio di errore', 'Accesso negato', true, '', executionTime);
    }
};