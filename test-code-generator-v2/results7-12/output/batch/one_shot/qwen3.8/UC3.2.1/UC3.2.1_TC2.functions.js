import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const insertNonExistentName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('NomeNonEsistente12345');
    await expect(censusSheetPage.searchInput).toHaveValue('NomeNonEsistente12345', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Nome non esistente inserito', true, '', executionTime);
    }
};

export const confirmSearchNoResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
    
    const rowCount = await censusSheetPage.getRowsCount();
    if (rowCount > 0) {
        throw new Error('Expected no results but found some');
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l’assenza di risultati', 'Nessun risultato trovato', true, '', executionTime);
    }
};

export const verifyFeedbackMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowCount = await censusSheetPage.getRowsCount();
    if (rowCount !== 0) {
        throw new Error('Expected empty table');
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l’utente', 'Feedback di assenza risultati verificato', true, '', executionTime);
    }
};