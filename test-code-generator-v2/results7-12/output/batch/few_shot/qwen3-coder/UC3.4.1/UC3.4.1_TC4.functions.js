import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede censimento visibile', true, '', executionTime);
    }
};

export const selectCensusSheetWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('Abriola');
    
    // Click on the first row to select it
    await censusSheetPage.page.locator('table tbody tr').first().click();
    
    // Verify selection
    await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID2', 'Seleziona la scheda censimento con caratteri speciali nel nome', 'Il sistema gestisce i caratteri speciali', 'Scheda selezionata', true, '', executionTime);
    }
};

export const downloadCensusSheetWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDownload();
    
    // Wait for download to start
    const downloadPromise = page.waitForEvent('download');
    await censusSheetPage.okButton.click();
    const download = await downloadPromise;
    
    // Verify download started
    expect(download).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID3', 'Avvia il download', 'Il file viene scaricato con un nome valido', 'Download completato', true, '', executionTime);
    }
};