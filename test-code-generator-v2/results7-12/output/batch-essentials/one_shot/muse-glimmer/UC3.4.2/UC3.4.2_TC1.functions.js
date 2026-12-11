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
        reporter.addStep('UC3.4.2_TC1_ID1', 'Seleziona operazione di cancellazione', 'Viene richiesta la conferma dell\'eliminazione', 'Conferma visualizzata', true, '', executionTime);
    }
};

export const confirmDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickConfirmAzioneDelete();
    await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC1_ID2', 'Conferma eliminazione scheda', 'Scheda eliminata e messaggio di conferma visualizzato', 'Messaggio di conferma visibile', true, '', executionTime);
    }
};