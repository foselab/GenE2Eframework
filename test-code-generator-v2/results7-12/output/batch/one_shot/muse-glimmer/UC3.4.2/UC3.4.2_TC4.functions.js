import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectMultipleForDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickAzioneDelete();
    await expect(census.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID1', 'Seleziona più schede per eliminazione', 'Sistema richiede conferma per ogni scheda', 'Conferma richiesta', true, '', executionTime);
    }
};

export const confirmMultipleDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickConfirmAzioneDelete();
    await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC4_ID2', 'Conferma eliminazione schede', 'Tutte le schede eliminate con messaggio di conferma', 'Messaggio di conferma visibile', true, '', executionTime);
    }
};