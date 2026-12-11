import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const loginAndNavigateToCensusSheet = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await openCensusSheetSection(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID0', 'Accede alla piattaforma e apre la sezione schede censimento', 'La sezione schede censimento è aperta', 'Precondizione UC3 completata', true, '', executionTime);
    }
};

export const verifySearchBarVisible = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const insertSearchParameters = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('Abriola');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID2', 'Inserisci parametri di ricerca validi', 'I parametri vengono accettati', 'Parametro "Abriola" inserito e accettato', true, '', executionTime);
    }
};

export const verifySearchResults = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC1_ID3', 'Esegui la ricerca', 'Vengono visualizzate le informazioni relative ai parametri inseriti', `Righe visualizzate: ${rowCount}`, true, '', executionTime);
    }
};