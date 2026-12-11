import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const ensurePreconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);

    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID0', 'Precondizione UC3', 'Sezione schede censimento aperta', 'Sezione aperta', true, '', executionTime);
    }
};

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const has = await censusPage.hasResults();
    const rowsCount = await censusPage.getRowsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Righe presenti: ${rowsCount}, hasResults: ${has}`, true, '', executionTime);
    }
};

export const sortByColumn = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await censusPage.clickSchedaColumn();
    await censusPage.page.waitForLoadState('networkidle').catch(() => {});
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID2', 'Seleziona una colonna per l’ordinamento e clicca sul nome della colonna', 'Le righe vengono ordinate in base alla selezione', `Righe dopo ordinamento: ${rowsCount}`, true, '', executionTime);
    }
};

export const scrollColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await expect(censusPage.azioniColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.schedaColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.comuneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.statsColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.statoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.infoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.creazioneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.aggiornamentoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Colonne visibili', true, '', executionTime);
    }
};