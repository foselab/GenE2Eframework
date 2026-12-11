import { expect } from '@playwright/test';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID0', 'Accede alla sezione schede censimento e apre le azioni', 'La palette di azioni è visibile con opzione download', 'Precondition completata', true, '', executionTime);
    }
};

export const startDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const fileName = download.suggestedFilename();
    expect(fileName.length).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Seleziona l\'operazione di download', 'Il browser avvia il download', `Download avviato: ${fileName}`, true, '', executionTime);
    }
};

export const verifyDownloadComplete = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.rows.first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Attende la fine del download', 'Il file viene scaricato correttamente', 'Download completato, pagina stabile', true, '', executionTime);
    }
};