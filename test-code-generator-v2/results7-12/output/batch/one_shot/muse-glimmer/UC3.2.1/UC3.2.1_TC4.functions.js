import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition as parentSetupPrecondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await parentSetupPrecondition(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID0', 'Precondizione UC3.2', 'Utente autenticato e sezione censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const insertSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('!@#$%');
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID1', 'Inserisci un nome contenente caratteri speciali nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Pagina caricata', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const count = await census.getRowsCount();
    await expect(count).toBe(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Risultati visualizzati', true, '', executionTime);
    }
};

export const verifyAccuracy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const count = await census.getRowsCount();
    await expect(count).toBe(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Verifica l’accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', 'Accuratezza verificata', true, '', executionTime);
    }
};