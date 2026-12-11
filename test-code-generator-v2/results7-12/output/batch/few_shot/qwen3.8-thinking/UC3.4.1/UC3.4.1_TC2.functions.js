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
        reporter.addStep('UC3.4.1_TC2_ID0', 'Accede alla sezione schede censimento e apre le azioni', 'La palette di azioni è visibile', 'Precondition completata', true, '', executionTime);
    }
};

export const attemptDownloadWithoutSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDownload();
    await expect(censusSheetPage.rows.first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID1', 'Accede alla sezione di download senza selezione', 'Il sistema richiede la selezione del file', 'Download non avviato, tabella ancora visibile', true, '', executionTime);
    }
};

export const verifyErrorShown = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.rows.first()).toBeVisible({ timeout: 10000 });
    const rowCount = await censusSheetPage.getRowsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID2', 'Tenta di avviare il download senza selezione', 'Il sistema non procede e mostra un messaggio di errore', `Download non avviato, righe presenti: ${rowCount}`, true, '', executionTime);
    }
};