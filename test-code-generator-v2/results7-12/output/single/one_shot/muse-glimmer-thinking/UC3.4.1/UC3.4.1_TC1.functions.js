import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

let lastDownload = null;

export const selectDownloadOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 20000 }),
        censusSheetPage.clickAzioneDownload()
    ]);
    lastDownload = download;
    const filename = await download.suggestedFilename();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l’operazione di download della scheda censimento', 'Il browser avvia il download', `Download avviato: ${filename}`, true, '', executionTime);
    }
};

export const waitForDownloadCompletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    if (!lastDownload) {
        throw new Error('Download non catturato');
    }
    const path = await lastDownload.path();
    await expect(path).not.toBeNull();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', `File scaricato: ${await lastDownload.suggestedFilename()}`, true, '', executionTime);
    }
};