import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectMultipleDelete = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID1', 'Seleziona più schede censimento per l’eliminazione', 'Il sistema richiede conferma per ogni scheda selezionata', 'Conferma eliminazione visibile', true, '', executionTime);
    }
};

export const confirmMultipleDelete = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID2', 'Conferma l’eliminazione di tutte le schede', 'Il sistema elimina tutte le schede e visualizza un messaggio di conferma', 'Messaggio di conferma eliminazione visibile', true, '', executionTime);
    }
};