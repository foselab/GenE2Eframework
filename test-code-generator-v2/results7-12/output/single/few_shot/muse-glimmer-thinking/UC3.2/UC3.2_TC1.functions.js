import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessSearchSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);

    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const insertSearchParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await censusPage.searchByName('Abriola');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID2', 'Inserisci parametri di ricerca validi (es. nome, data)', 'I parametri vengono accettati', 'Parametri inseriti e accettati', true, '', executionTime);
    }
};

export const executeSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await expect(async () => {
        const count = await censusPage.getRowsCount();
        if (count < 1) throw new Error('Nessuna riga trovata');
    }).toPass({ timeout: 10000 });

    const rowsCount = await censusPage.getRowsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID3', 'Esegui la ricerca', 'Vengono visualizzate le informazioni relative ai parametri inseriti', `Righe visualizzate: ${rowsCount}`, true, '', executionTime);
    }
};