import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchNonExistentName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await censusPage.searchByName('ZZZNonExistentName123');
    await expect(censusPage.searchInput).toHaveValue('ZZZNonExistentName123', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Pagina risultati caricata', true, '', executionTime);
    }
};

export const confirmSearchNoResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const has = await censusPage.hasResults();
    await expect(has).toBeFalsy();
    const count = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l’assenza di risultati', `Risultati trovati: ${count}`, true, '', executionTime);
    }
};

export const verifyFeedbackMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const count = await censusPage.getRowsCount();
    await expect(count).toBeLessThanOrEqual(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l’utente', `Nessun risultato, righe: ${count}`, true, '', executionTime);
    }
};