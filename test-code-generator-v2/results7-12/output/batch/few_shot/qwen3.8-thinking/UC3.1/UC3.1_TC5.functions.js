import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Righe visibili: ${rowsCount}`, true, '', executionTime);
    }
};

export const searchCensusSheets = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('Abriola');
    await page.waitForLoadState('networkidle').catch(() => {});

    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThan(0);
    const firstRowText = await censusSheetPage.getRowText(0);
    expect(firstRowText.length).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID2', 'Inserisci un termine di ricerca e premi il pulsante di ricerca', 'I risultati della ricerca vengono visualizzati correttamente', `Risultati: ${rowsCount}, prima riga: ${firstRowText.substring(0, 50)}`, true, '', executionTime);
    }
};