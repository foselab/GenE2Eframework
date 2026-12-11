import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetAndVerifyList } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectDeleteOperation = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await openCensusSheetAndVerifyList(page, null);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Viene richiesta la conferma dell\'eliminazione', 'Dialogo di conferma eliminazione visibile con pulsante conferma', true, '', executionTime);
    }
};

export const cancelDeletionAndVerifySheetIntact = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickCancelAzioneDelete();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID2', 'Annulla l\'eliminazione della scheda indicata', 'L\'operazione di eliminazione viene interrotta e la scheda rimane integra', `Scheda ancora presente nella lista, righe visibili: ${rowCount}`, true, '', executionTime);
    }
};