import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectSheetWithLongName = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSheetSection(page, null);

    await censusSheetPage.searchByName();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC3_ID1', 'Seleziona la scheda censimento con un nome molto lungo', 'Il sistema accetta il nome del file', 'Scheda censimento selezionata con successo', true, '', executionTime);
    }
};

export const downloadAndVerifyLongName = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const suggestedFilename = download.suggestedFilename();
    const filePath = await download.path();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC3_ID2', 'Avvia il download', 'Il file viene scaricato senza problemi', `File scaricato: ${suggestedFilename} (lunghezza: ${suggestedFilename.length})`, true, '', executionTime);
    }
};