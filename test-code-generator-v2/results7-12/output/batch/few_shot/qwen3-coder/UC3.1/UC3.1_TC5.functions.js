import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Tabella visibile', true, '', executionTime);
    }
};

export const searchForData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Search for a known name
    await censusSheetPage.searchByName('Abriola');
    
    // Wait for results to load
    await page.waitForLoadState('networkidle');
    
    const hasResults = await censusSheetPage.hasResults();
    await expect(hasResults).toBe(true);
    
    const rowsCount = await censusSheetPage.getRowsCount();
    await expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID2', 'Inserisci un termine di ricerca e premi il pulsante di ricerca', 'I risultati della ricerca vengono visualizzati correttamente', `Righe trovate: ${rowsCount}`, true, '', executionTime);
    }
};