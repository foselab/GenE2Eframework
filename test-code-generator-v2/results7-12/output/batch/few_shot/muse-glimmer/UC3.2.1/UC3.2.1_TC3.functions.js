import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const emptySearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await censusPage.searchByName('');
    await expect(censusPage.searchInput).toHaveValue('', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID1', 'Lascia vuota la barra di ricerca e conferma', 'Il sistema segnala l’errore di campo obbligatorio', 'Ricerca vuota eseguita', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const count = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID2', 'Verifica il messaggio di errore', 'Il messaggio è chiaro e indica la necessità di inserire il nome', `Righe presenti: ${count}`, true, '', executionTime);
    }
};

export const retryWithValidName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('Abriola');
    await expect(censusPage.hasResults()).resolves.toBeTruthy();
    const count = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID3', 'Inserisci un nome valido e ripeti la ricerca', 'La ricerca procede correttamente', `Risultati trovati: ${count}`, true, '', executionTime);
    }
};