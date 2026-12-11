import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC3_4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID0', 'Precondizione UC3.4', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDelete();
    await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID1', 'Seleziona operazione di cancellazione', 'Viene richiesta la conferma dell\'eliminazione', 'Conferma eliminazione visualizzata', true, '', executionTime);
    }
};

export const cancelDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickCancelAzioneDelete();
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID2', 'Annulla eliminazione scheda', 'Operazione di eliminazione interrotta e scheda rimane integra', `Scheda presente, righe: ${rowsCount}`, true, '', executionTime);
    }
};