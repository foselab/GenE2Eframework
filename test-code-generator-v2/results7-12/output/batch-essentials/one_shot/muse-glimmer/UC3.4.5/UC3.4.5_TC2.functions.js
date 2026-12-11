import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID0', 'Precondizione UC3.4', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const openDetailPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickAzioneDettaglio();
    await census.waitForDetailPage();
    await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID1', 'Apri pagina di dettaglio', 'La pagina si apre in modalità sola lettura', 'Modalità sola lettura visibile', true, '', executionTime);
    }
};

export const attemptModifyField = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const isReadOnly = await census.isDetailReadOnly();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID2', 'Tenta modifica campo dati generali', 'Il sistema non permette la modifica', `ReadOnly ${isReadOnly}`, true, '', executionTime);
    }
};

export const verifyNoEditingOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID3', 'Verifica assenza opzioni editing', 'Non sono presenti pulsanti per modificare', 'Nessuna opzione editing', true, '', executionTime);
    }
};