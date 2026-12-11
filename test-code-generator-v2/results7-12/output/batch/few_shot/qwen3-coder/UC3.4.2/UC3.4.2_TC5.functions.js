import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede censimento visibile', true, '', executionTime);
    }
};

export const selectDeleteAction = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });
    await censusSheetPage.deleteOption.click();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID2', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Il messaggio di conferma è chiaro e comprensibile', 'Messaggio di conferma visibile', true, '', executionTime);
    }
};

export const confirmDeleteAction = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.confirmDeleteButton.click();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const messageText = await censusSheetPage.deleteSuccessMessage.innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID3', 'Conferma l\'eliminazione della scheda indicata', 'Il sistema visualizza un messaggio di conferma dell’avvenuta eliminazione in modo chiaro e utente-friendly', messageText, true, '', executionTime);
    }
};