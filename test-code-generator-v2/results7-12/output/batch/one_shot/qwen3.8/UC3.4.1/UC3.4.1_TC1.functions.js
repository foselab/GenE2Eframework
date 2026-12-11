import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectDownloadOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l’operazione di download della scheda censimento', 'Il browser avvia il download', 'Opzione download selezionata', true, '', executionTime);
    }
};

export const awaitDownloadCompletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const filePath = await download.path();
    const fileName = download.suggestedFilename();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', `File scaricato: ${fileName}`, true, '', executionTime);
    }
};