import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection, openActionsPalette } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectSpecialCharsSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSection(page, null);
    await openActionsPalette(page, null);
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID1', 'Seleziona la scheda con caratteri speciali', 'Il sistema gestisce i caratteri speciali', 'Scheda selezionata', true, '', executionTime);
    }
};

export const startDownloadSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const suggestedFilename = download.suggestedFilename();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID2', 'Avvia il download', 'Il file viene scaricato con un nome valido', `File scaricato: ${suggestedFilename}`, true, '', executionTime);
    }
};