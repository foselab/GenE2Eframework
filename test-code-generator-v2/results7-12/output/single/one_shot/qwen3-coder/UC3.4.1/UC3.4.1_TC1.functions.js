import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectDownloadOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDownload();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l\'operazione di download della scheda censimento', 'Il browser avvia il download', 'Download iniziato', true, '', executionTime);
    }
};

export const waitForDownloadCompletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Wait for download to complete by listening for the download event
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'OK' }).click();
    
    const download = await downloadPromise;
    await expect(download).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', 'Download completato', true, '', executionTime);
    }
};