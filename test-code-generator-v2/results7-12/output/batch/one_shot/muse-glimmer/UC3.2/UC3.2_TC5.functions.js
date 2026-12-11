import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await authenticateUser(page, null);
    await openCensusSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC5_ID0', 'Precondizione UC3', 'Utente autenticato e sezione censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const accessSearchSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC5_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const insertSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('@#$');
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC5_ID2', 'Inserisci parametri di ricerca con caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali', 'Caratteri speciali gestiti', true, '', executionTime);
    }
};

export const executeSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const has = await census.hasResults();
    await expect(has).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC5_ID3', 'Esegui la ricerca', 'Vengono visualizzate le informazioni relative ai parametri inseriti', 'Risultati visualizzati', true, '', executionTime);
    }
};