import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const ensurePreconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID0', 'Precondizione UC3', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect.poll(async () => await censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);
    const count = await censusSheetPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Search input visibile, righe presenti: ${count}`, true, '', executionTime);
    }
};

export const sortByColumn = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickSchedaColumn();
    await censusSheetPage.hasResults();
    await expect.poll(async () => await censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);
    const count = await censusSheetPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID2', 'Seleziona una colonna per l’ordinamento e clicca sul nome della colonna', 'Le righe vengono ordinate in base alla selezione', `Colonna Scheda cliccata, righe presenti: ${count}`, true, '', executionTime);
    }
};

export const scrollColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.azioniColumn).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Colonne Azioni e Sottomissione visibili', true, '', executionTime);
    }
};