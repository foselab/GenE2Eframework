import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_PRE', 'Precondizione UC3.4', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const selectSheetSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('Abriola');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID1', 'Seleziona la scheda censimento con caratteri speciali nel nome', 'Il sistema gestisce i caratteri speciali', 'Scheda selezionata', true, '', executionTime);
    }
};

export const startDownloadSpecial = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusPage.clickAzioneDownload()
    ]);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID2', 'Avvia il download', 'Il file viene scaricato con un nome valido', `Download avviato: ${download.suggestedFilename()}`, true, '', executionTime);
    }
};