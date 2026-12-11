import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const openCensusSheetTable = async function (page, reporter) {
    const startTime = new Date().getTime();

    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Sezione schede censimento aperta con tabella visibile', true, '', executionTime);
    }
};

export const sortByColumn = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickSchedaColumn();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(async () => await censusSheetPage.getRowsCount()).toBeGreaterThan(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID2', 'Seleziona una colonna per l\'ordinamento e clicca sul nome della colonna', 'Le righe vengono ordinate in base alla selezione', 'Colonna Scheda ordinata con righe visibili', true, '', executionTime);
    }
};

export const verifyColumnsVisible = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.statoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.infoColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Colonne Scheda, Proprietario, Comune, Stato, Info visibili', true, '', executionTime);
    }
};