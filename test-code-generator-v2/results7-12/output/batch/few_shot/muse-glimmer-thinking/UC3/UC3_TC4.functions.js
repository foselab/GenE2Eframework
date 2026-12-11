import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { enterValidCredentials, submitLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await enterValidCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID1', 'Precondizione UC1', 'Utente autenticato', 'Autenticazione completata', true, '', executionTime);
    }
};

export const openCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID2', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione aperta', true, '', executionTime);
    }
};

export const verifyElementsPresence = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(censusPage.azioniColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.schedaColumn).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID3', 'Verifica la presenza di tutti gli elementi previsti', 'Tutti gli elementi sono presenti e funzionano come previsto', 'Elementi verificati', true, '', executionTime);
    }
};