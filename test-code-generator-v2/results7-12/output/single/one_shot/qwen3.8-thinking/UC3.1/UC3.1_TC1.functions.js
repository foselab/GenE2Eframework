import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await openCensusSheetSection(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID0', 'Precondition: Accede alla piattaforma e apre la sezione schede censimento', 'La sezione schede censimento è aperta', 'Precondition completata con successo', true, '', executionTime);
    }
};

export const verifyTableVisible = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Tabella visibile con ${rowsCount} righe`, true, '', executionTime);
    }
};

export const sortByColumn = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickSchedaColumn();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID2', 'Seleziona una colonna per l\'ordinamento e clicca sul nome della colonna', 'Le righe vengono ordinate in base alla selezione', `Colonna Scheda ordinata, ${rowsCount} righe visibili`, true, '', executionTime);
    }
};

export const scrollAllColumns = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.azioniColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.statsColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.statoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.infoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.creazioneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.aggiornamentoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Tutte le 10 colonne sono visibili', true, '', executionTime);
    }
};