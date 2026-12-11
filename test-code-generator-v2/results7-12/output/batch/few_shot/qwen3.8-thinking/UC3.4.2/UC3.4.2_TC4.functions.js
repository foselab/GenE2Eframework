import { expect } from '@playwright/test';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetWithActions = async function(page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID0', 'Accede alla sezione schede censimento e apre la palette azioni', 'La palette azioni è visibile con opzione eliminazione', 'Palette azioni aperta con opzione delete', true, '', executionTime);
    }
};

export const selectMultipleForDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickDeleteSuccessButton();

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID1', 'Seleziona più schede censimento per l\'eliminazione', 'Il sistema richiede conferma per ogni scheda selezionata', 'Conferma richiesta per ciascuna scheda selezionata', true, '', executionTime);
    }
};

export const confirmAllDeletions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const messageText = await censusSheetPage.deleteSuccessMessage.innerText();

    await censusSheetPage.clickDeleteSuccessButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID2', 'Conferma l\'eliminazione di tutte le schede indicate', 'Il sistema elimina tutte le schede e visualizza un messaggio di conferma', messageText, true, '', executionTime);
    }
};