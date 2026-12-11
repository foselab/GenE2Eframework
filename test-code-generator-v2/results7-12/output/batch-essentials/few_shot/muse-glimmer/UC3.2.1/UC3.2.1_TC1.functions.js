import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const insertValidName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await censusPage.searchByName('Abriola');
    await expect(censusPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID1', 'Inserisci un nome valido nella barra di ricerca', 'La pagina di risultati si carica correttamente', 'Pagina risultati caricata', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.hasResults()).resolves.toBeTruthy();
    const count = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati', `Risultati trovati: ${count}`, true, '', executionTime);
    }
};

export const viewDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID3', 'Visualizza i dettagli delle schede censimento trovate', 'Le informazioni sono complete e corrette', 'Dettagli visibili', true, '', executionTime);
    }
};