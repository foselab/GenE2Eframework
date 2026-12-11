import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginToPlatform = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID1', 'Accedi alla piattaforma e autenticati', 'La dashboard principale viene visualizzata', 'Autenticazione completata con successo', true, '', executionTime);
    }
};

export const navigateWithSpecialChars = async function (page, reporter) {
    const startTime = new Date().getTime();

    const modifiedUrl = process.env.E2E_CTS_URL + '?param=test%20value%26special';
    await page.goto(modifiedUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID2', 'Modifica manualmente l\'URL del menù laterale aggiungendo caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali e apre la sezione', 'Sezione schede censimento aperta con URL contenente caratteri speciali', true, '', executionTime);
    }
};

export const verifySectionOpens = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID3', 'Verifica che la sezione si apra correttamente', 'La sezione si apre correttamente nonostante i caratteri speciali', 'Elementi della sezione censimento visibili', true, '', executionTime);
    }
};