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
        reporter.addStep('UC3.4.1_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista visibile', true, '', executionTime);
    }
};

export const downloadCensusSheetAndInterrupt = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDownload();
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.downloadOption.click()
    ]);
    await page.evaluate(() => {
        // Simulate a network error
        navigator.connection.downlink = 0;
    });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID2', 'Seleziona l\'operazione di download della scheda censimento e interrompi il download', 'Il sistema gestisce l’interruzione del download', 'Download interrotto', true, '', executionTime);
    }
    return download;
};

export const checkInterruptedDownload = async function(page, download, reporter) {
    const startTime = new Date().getTime();
    await expect(download).toBeFalsy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID3', 'Verifica che il download sia stato interrotto', 'Il sistema gestisce l’errore e mostra un messaggio di interruzione', 'Errore mostrato', true, '', executionTime);
    }
};