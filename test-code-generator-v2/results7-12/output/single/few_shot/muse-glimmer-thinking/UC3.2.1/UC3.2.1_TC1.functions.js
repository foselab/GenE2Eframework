import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSearchSection } from '../UC3.2/UC3.2_TC1.functions.js';

export const openSearchSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessSearchSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID0', 'Precondizione UC3.2 - Accesso sezione ricerca', 'Sezione ricerca accessibile', 'Sezione ricerca accessibile', true, '', executionTime);
    }
};

export const insertValidName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('Abriola');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID1', 'Inserisci un nome valido nella barra di ricerca', 'La pagina di risultati si carica correttamente', 'Barra di ricerca visibile dopo inserimento', true, '', executionTime);
    }
};

export const confirmSearchResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(async () => {
        const count = await censusPage.getRowsCount();
        if (count < 1) throw new Error('Nessuna riga trovata');
    }).toPass({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati', `Righe visualizzate: ${rowsCount}`, true, '', executionTime);
    }
};

export const viewDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID3', 'Visualizza i dettagli delle schede censimento trovate', 'Le informazioni sono complete e corrette', 'Dettagli scheda visibili', true, '', executionTime);
    }
};