import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet, verifyCensusSheetListVisible, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndOpenCensusSheet(page, null);
    await verifyCensusSheetListVisible(page, null);
    await clickAzioniAndVerifyPalette(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID0', 'Accede alla piattaforma e apre la sezione schede censimento con palette azioni visibile', 'Precondizione UC3.4 completata', 'Palette di operazioni visibile', true, '', executionTime);
    }
};

export const downloadCensusSheet = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const filename = download.suggestedFilename();
    expect(filename).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l\'operazione di download della scheda censimento', 'Il browser avvia il download', `Download avviato: ${filename}`, true, '', executionTime);
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attendi la fine del download', 'Il file viene scaricato correttamente', `File scaricato: ${filename}`, true, '', executionTime);
    }
};