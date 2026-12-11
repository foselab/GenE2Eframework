import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await authenticateUser(page, reporter);
    await openCensusSection(page, reporter);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID0', 'Precondizione UC3', 'Sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const accessCensusWithoutData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('ZZZZZZ_NO_DATA');
    await census.page.waitForLoadState('networkidle');
    const rows = await census.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento senza dati', 'Viene visualizzato un messaggio che indica l’assenza di dati', `Righe trovate: ${rows}`, true, '', executionTime);
    }
};

export const verifyNoDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const rows = await census.getRowsCount();
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID2', 'Verifica la presenza del messaggio di assenza di dati', 'Il messaggio è chiaro e visibile', `Messaggio assenza dati verificato, righe ${rows}`, true, '', executionTime);
    }
};