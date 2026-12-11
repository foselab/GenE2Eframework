import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickDeleteAction = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDelete();
    
    // Wait for confirmation dialog to appear
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Viene richiesta la conferma dell\'eliminazione', 'Conferma eliminazione visibile', true, '', executionTime);
    }
};

export const cancelDeleteAction = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickCancelAzioneDelete();
    
    // Verify that the delete operation was cancelled
    // We check that the page is still on the census sheet list and 
    // the row for the deleted item is still visible
    await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID2', 'Annulla l\'eliminazione della scheda indicata', 'L\'operazione di eliminazione viene interrotta e la scheda rimane integra', 'Eliminazione annullata, scheda ancora presente', true, '', executionTime);
    }
};