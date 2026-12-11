import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectMultipleSheetsForDeletion = async function (page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    const initialCount = await censusSheetPage.getRowsCount();
    expect(initialCount).toBeGreaterThanOrEqual(2);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID1', 'Seleziona più schede censimento per l\'eliminazione', 'Il sistema richiede conferma per ogni scheda selezionata', `Conferma eliminazione richiesta per la prima scheda (righe iniziali: ${initialCount})`, true, '', executionTime);
    }
};

export const confirmMultipleDeletions = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickDeleteSuccessButton();

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickDeleteSuccessButton();

    const finalCount = await censusSheetPage.getRowsCount();
    expect(finalCount).toBeLessThanOrEqual(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID2', 'Conferma l\'eliminazione di tutte le schede indicate', 'Il sistema elimina tutte le schede e visualizza un messaggio di conferma', `Tutte le schede eliminate (righe finali: ${finalCount})`, true, '', executionTime);
    }
};