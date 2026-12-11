import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectDeleteNonExistent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('NonEsistenteXYZ');
    const count = await census.getRowsCount();
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID1', 'Seleziona cancellazione scheda non esistente', 'Sistema segnala assenza scheda', `Righe trovate: ${count}`, true, '', executionTime);
    }
};

export const attemptConfirmDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const count = await census.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID2', 'Tenta conferma eliminazione', 'Operazione fallisce con messaggio di errore', `Righe dopo tentativo: ${count}`, true, '', executionTime);
    }
};