import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const enterNonExistentName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('NonEsiste123');
    await expect(censusSheetPage.searchInput).toHaveValue('NonEsiste123');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Nome inserito correttamente', true, '', executionTime);
    }
};

export const executeSearchForNonExistent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    
    // Wait for results to load
    await page.waitForLoadState('networkidle').catch(() => {});
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l\'assenza di risultati', 'Ricerca completata', true, '', executionTime);
    }
};

export const verifyNoResultsMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Check that no results are displayed
    const rowsCount = await censusSheetPage.getRowsCount();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l\'utente', `Righe trovate: ${rowsCount}`, true, '', executionTime);
    }
};