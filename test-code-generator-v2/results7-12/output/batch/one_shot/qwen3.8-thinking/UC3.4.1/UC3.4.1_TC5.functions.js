import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const startDownload = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSheetSection(page, null);

    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const suggestedFilename = download.suggestedFilename();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID1', 'Avvia il download della scheda censimento', 'Il browser avvia il download', `Download avviato: ${suggestedFilename}`, true, '', executionTime);
    }

    return download;
};

export const interruptDownload = async function (page, reporter, download) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await download.cancel();

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID2', 'Interrompi manualmente il download', 'Il sistema gestisce l\'errore e mostra un messaggio di interruzione', 'Download interrotto, pagina in stato valido', true, '', executionTime);
    }
};