import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessCensusSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID1', 'Precondizione UC3.4', 'Sezione schede censimento accessibile', 'Sezione accessibile', true, '', executionTime);
    }
};

export const startDownloadInterrupted = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusPage.clickAzioneDownload()
    ]);
    await expect(download).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID2', 'Avvia download', 'Il browser avvia il download', 'Download avviato', true, '', executionTime);
    }
};

export const interruptDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.errorMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID3', 'Interrompi download', 'Il sistema gestisce errore e mostra messaggio', 'Messaggio interruzione visibile', true, '', executionTime);
    }
};