import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectDeleteAndVerifyClearMessage = async function (page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.cancelDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Il messaggio di conferma è chiaro e comprensibile', 'Dialogo di conferma con pulsanti conferma e annulla chiaramente visibili', true, '', executionTime);
    }
};

export const confirmAndVerifyClearSuccessMessage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.deleteSuccessButton).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickDeleteSuccessButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID2', 'Conferma l\'eliminazione della scheda indicata', 'Il sistema visualizza un messaggio di conferma dell\'avvenuta eliminazione in modo chiaro e utente-friendly', 'Messaggio di successo con pulsante di ritorno alla tabella chiaramente visibile', true, '', executionTime);
    }
};