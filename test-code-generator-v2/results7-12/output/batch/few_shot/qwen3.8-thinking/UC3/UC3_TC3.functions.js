import { expect } from '@playwright/test';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const loginToPlatform = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID1', 'Accedi alla piattaforma e autenticati', 'La dashboard principale viene visualizzata', 'Autenticazione completata con successo', true, '', executionTime);
    }
};

export const navigateWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await page.goto(process.env.E2E_CTS_URL + '?ref=sp%40cial%20%26%3D%22test%22', { waitUntil: 'domcontentloaded', timeout: 20000 });
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID2', 'Modifica manualmente l\'URL del menù laterale aggiungendo caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali e apre la sezione', 'Sezione caricata correttamente con caratteri speciali nell\'URL', true, '', executionTime);
    }
};