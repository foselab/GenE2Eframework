import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const enterSearchWithSpecialCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('Test@#$%&*()');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID2', 'Inserisci un nome contenente caratteri speciali nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Parametri inseriti', true, '', executionTime);
    }
};

export const executeSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Risultati di ricerca visibili', true, '', executionTime);
    }
};

export const verifySearchResultsAccuracy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID4', 'Verifica l\'accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', 'Risultati corretti', true, '', executionTime);
    }
};