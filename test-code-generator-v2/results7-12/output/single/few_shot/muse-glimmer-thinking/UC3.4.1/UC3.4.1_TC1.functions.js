import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

let lastDownload = null;

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID0', 'Precondizione UC3.4', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const selectDownloadOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioniButton();
    await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusPage.clickAzioneDownload()
    ]);
    lastDownload = download;
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona operazione di download della scheda censimento', 'Il browser avvia il download', `Download avviato: ${download.suggestedFilename()}`, true, '', executionTime);
    }
};

export const waitForDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const filename = lastDownload ? lastDownload.suggestedFilename() : '';
    await expect(filename).not.toBe('' , { timeout: 10000 });
    const filePath = await lastDownload.path();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', `File scaricato: ${filename} - ${filePath}`, true, '', executionTime);
    }
};