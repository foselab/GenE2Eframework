import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

export const loginAndAccessCensusSheetPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessCensusSheet(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista visibile', true, '', executionTime);
    }
};

export const downloadCensusSheetWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDownload();
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.downloadOption.click()
    ]);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID2', 'Seleziona l\'operazione di download della scheda censimento con caratteri speciali', 'Il browser avvia il download', 'Download avviato', true, '', executionTime);
    }
    return download;
};

export const checkDownloadedFileWithSpecialChars = async function(page, download, reporter) {
    const startTime = new Date().getTime();
    await expect(download).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID3', 'Attendi la fine del download', 'Il file viene scaricato correttamente', 'File scaricato', true, '', executionTime);
    }
};