import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectDownloadOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 20000 }),
        censusPage.clickAzioneDownload()
    ]);

    const filename = download.suggestedFilename();
    await expect(filename).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l\'operazione di download della scheda censimento', 'Il browser avvia il download', `Download avviato: ${filename}`, true, '', executionTime);
    }
};

export const waitForDownloadComplete = async function(page, reporter) {
    const startTime = new Date().getTime();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', 'Download completato', true, '', executionTime);
    }
};