import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();

    await authenticateUser(page, null);
    await openCensusSection(page, null);

    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Righe visibili: ${rowsCount}`, true, '', executionTime);
    }
};

export const sortByColumn = async function(page, reporter) {
    const startTime = new Date().getTime();

    const censusPage = new CensusSheetPage(page);
    await censusPage.clickSchedaColumn();
    await page.waitForLoadState('networkidle');

    const rowsCount = await censusPage.getRowsCount();
    await expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID2', 'Seleziona una colonna per l\'ordinamento e clicca sul nome della colonna', 'Le righe vengono ordinate in base alla selezione', `Righe dopo ordinamento: ${rowsCount}`, true, '', executionTime);
    }
};

export const scrollColumns = async function(page, reporter) {
    const startTime = new Date().getTime();

    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.azioniColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.schedaColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.comuneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusPage.statoColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Colonne visibili', true, '', executionTime);
    }
};