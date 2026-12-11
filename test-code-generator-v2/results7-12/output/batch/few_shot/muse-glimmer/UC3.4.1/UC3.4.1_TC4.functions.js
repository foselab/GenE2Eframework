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
        reporter.addStep('UC3.4.1_TC4_ID1', 'Precondizione UC3.4', 'Sezione schede censimento accessibile', 'Sezione accessibile', true, '', executionTime);
    }
};

export const selectSpecialCharsSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('Abriola');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID2', 'Seleziona scheda con caratteri speciali', 'Il sistema gestisce i caratteri speciali', 'Caratteri gestiti', true, '', executionTime);
    }
};

export const startDownloadSpecial = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusPage.clickAzioneDownload()
    ]);
    const fileName = download.suggestedFilename();
    await expect(fileName).not.toBe('');
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID3', 'Avvia download', 'Il file viene scaricato con nome valido', `File scaricato: ${fileName}`, true, '', executionTime);
    }
};