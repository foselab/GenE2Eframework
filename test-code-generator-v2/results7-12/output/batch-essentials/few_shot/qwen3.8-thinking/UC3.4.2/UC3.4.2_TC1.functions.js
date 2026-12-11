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
        reporter.addStep('UC3.4.2_TC1_ID0', 'Accede alla sezione schede censimento e apre la palette azioni', 'La palette azioni è visibile con opzione eliminazione', 'Palette azioni aperta con opzione delete', true, '', executionTime);
    }
};

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC1_ID1', 'Seleziona l\'operazione di cancellazione', 'Viene richiesta la conferma dell\'eliminazione', 'Dialogo di conferma eliminazione visibile', true, '', executionTime);
    }
};

export const confirmDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const messageText = await censusSheetPage.deleteSuccessMessage.innerText();

    await censusSheetPage.clickDeleteSuccessButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC1_ID2', 'Conferma l\'eliminazione della scheda', 'Il sistema elimina la scheda e visualizza un messaggio di conferma', messageText, true, '', executionTime);
    }
};