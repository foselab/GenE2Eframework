import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await censusPage.clickAzioneDelete();
    await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Viene richiesta la conferma dell\'eliminazione', 'Dialogo di conferma visibile', true, '', executionTime);
    }
};

export const cancelDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await censusPage.clickCancelAzioneDelete();
    const rowsCount = await censusPage.getRowsCount();
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID2', 'Annulla l\'eliminazione della scheda indicata', 'L\'operazione di eliminazione viene interrotta e la scheda rimane integra', `Righe presenti dopo annullamento: ${rowsCount}`, true, '', executionTime);
    }
};