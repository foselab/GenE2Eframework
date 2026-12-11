import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDelete();
    await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC1_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Viene richiesta la conferma dell\'eliminazione', 'Conferma eliminazione richiesta', true, '', executionTime);
    }
};

export const confirmDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickConfirmAzioneDelete();
    await expect(censusPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC1_ID2', 'Conferma l\'eliminazione della scheda indicata', 'Il sistema elimina la scheda e visualizza un messaggio di conferma', 'Messaggio di conferma visualizzato', true, '', executionTime);
    }
};