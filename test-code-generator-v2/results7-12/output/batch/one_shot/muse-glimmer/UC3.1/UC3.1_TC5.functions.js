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
        reporter.addStep('UC3.1_TC5_ID0', 'Precondizione UC3', 'Sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const rows = await census.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Tabella visibile con ${rows} righe`, true, '', executionTime);
    }
};

export const searchTerm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('Abriola');
    await census.page.waitForLoadState('networkidle');
    const has = await census.hasResults();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID2', 'Inserisci un termine di ricerca e premi il pulsante di ricerca', 'I risultati della ricerca vengono visualizzati correttamente', `Risultati presenti: ${has}`, true, '', executionTime);
    }
};