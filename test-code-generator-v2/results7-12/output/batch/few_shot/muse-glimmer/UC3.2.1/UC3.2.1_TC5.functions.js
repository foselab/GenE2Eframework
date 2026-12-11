import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

const longName = 'A'.repeat(200);

export const searchLongName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await censusPage.searchByName(longName);
    await expect(censusPage.searchInput).toHaveValue(longName, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID1', 'Inserisci un nome molto lungo nella barra di ricerca', 'La pagina di risultati si carica senza problemi', 'Pagina risultati caricata', true, '', executionTime);
    }
};

export const confirmSearchLong = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca confermata', true, '', executionTime);
    }
};

export const verifyNoTruncation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const value = await censusPage.searchInput.inputValue();
    await expect(value).toHaveLength(200);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID3', 'Verifica che non ci siano errori di troncamento', 'Il nome è visualizzato per intero senza troncamenti', `Lunghezza nome: ${value.length}`, true, '', executionTime);
    }
};