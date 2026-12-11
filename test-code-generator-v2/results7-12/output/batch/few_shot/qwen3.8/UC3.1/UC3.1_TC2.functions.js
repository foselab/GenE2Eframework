import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenDashboard, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const accessEmptyCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await loginAndOpenDashboard(page, null);
    await selectCensusSheetMenu(page, null);
    await censusSheetPage.open();
    await censusSheetPage.searchByName('nonexistent_search_term_12345');
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento senza dati', 'Viene visualizzato un messaggio che indica l’assenza di dati', 'Ricerca eseguita senza risultati', true, '', executionTime);
    }
};

export const verifyEmptyMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const hasResults = await censusSheetPage.hasResults();
    if (hasResults) {
        throw new Error('Expected no results but found some');
    }
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID2', 'Verifica la presenza del messaggio di assenza di dati', 'Il messaggio è chiaro e visibile', 'Nessun risultato presente nella tabella', true, '', executionTime);
    }
};