import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAuthenticate, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAuthenticate(page, null);
    await selectCensusSheetMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_PRE', 'Precondition UC3', 'Autenticazione e apertura sezione', 'Precondition eseguita', true, '', executionTime);
    }
};

export const accessSearchSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const insertInvalidParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchInput.fill('@#$%');
    await expect(censusPage.searchInput).toHaveValue('@#$%', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID2', 'Inserisci parametri di ricerca non validi (es. caratteri speciali)', 'Il sistema segnala l\'errore dei parametri', 'Valore inserito: @#$%', true, '', executionTime);
    }
};

export const attemptSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchInput.press('Enter');
    const has = await censusPage.hasResults();
    await expect(has).toBeFalsy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID3', 'Tenta di eseguire la ricerca', 'La ricerca non viene eseguita e compare un messaggio di errore', `Risultati presenti: ${has}`, true, '', executionTime);
    }
};