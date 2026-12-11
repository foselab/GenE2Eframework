import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetAndVerifyList, clickActionsAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetAndOpenActions = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await openCensusSheetAndVerifyList(page, null);
    await clickActionsAndVerifyPalette(page, null);

    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID0', 'Accede alla sezione schede censimento e apre la palette azioni', 'La palette di azioni è visibile con opzione download', 'Palette azioni visibile con opzione download', true, '', executionTime);
    }
};

export const downloadCensusSheet = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l\'operazione di download della scheda censimento', 'Il browser avvia il download', `File: ${suggestedFilename}`, true, '', executionTime);
    }

    return download;
};

export const verifyDownload = async function (page, reporter, download) {
    const startTime = new Date().getTime();

    const filePath = await download.path();
    expect(filePath).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', `Percorso file: ${filePath}`, true, '', executionTime);
    }
};