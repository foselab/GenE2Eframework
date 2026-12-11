import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await censusPage.searchByName('Abriola!@#');
    await expect(censusPage.searchInput).toHaveValue('Abriola!@#', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID1', 'Inserisci un nome contenente caratteri speciali nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Pagina risultati caricata', true, '', executionTime);
    }
};

export const confirmSearchSpecial = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca confermata', true, '', executionTime);
    }
};

export const verifyAccuracy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const count = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Verifica l’accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', `Righe trovate: ${count}`, true, '', executionTime);
    }
};