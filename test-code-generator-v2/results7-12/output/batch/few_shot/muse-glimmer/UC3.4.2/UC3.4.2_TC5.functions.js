import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessCensusSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDelete();
    await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Il messaggio di conferma è chiaro e comprensibile', 'Messaggio di conferma chiaro', true, '', executionTime);
    }
};

export const confirmDeletionUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickConfirmAzioneDelete();
    await expect(censusPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID2', 'Conferma l\'eliminazione della scheda indicata', 'Il sistema visualizza un messaggio di conferma dell\'avvenuta eliminazione in modo chiaro e utente-friendly', 'Messaggio utente-friendly visibile', true, '', executionTime);
    }
};