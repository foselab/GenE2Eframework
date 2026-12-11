import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickAzioneDelete();
    await expect(census.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID1', 'Seleziona cancellazione scheda', 'Messaggio di conferma chiaro e comprensibile', 'Conferma visualizzata', true, '', executionTime);
    }
};

export const confirmDeletionUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickConfirmAzioneDelete();
    await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC5_ID2', 'Conferma eliminazione scheda', 'Messaggio di conferma utente-friendly visualizzato', 'Messaggio chiaro visibile', true, '', executionTime);
    }
};