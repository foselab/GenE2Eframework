import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessSearchSection } from '../UC3.2/UC3.2_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await accessSearchSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID0', 'Precondition: UC3.2', 'Sezione di ricerca accessibile', 'Sezione di ricerca accessibile', true, '', executionTime);
    }
};

export const insertValidName = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('Abriola');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID1', 'Inserisci un nome valido nella barra di ricerca', 'La pagina di risultati si carica correttamente', 'Nome "Abriola" inserito nella barra di ricerca', true, '', executionTime);
    }
};

export const confirmSearch = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    const count = await censusSheetPage.getRowsCount();
    expect(count).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati', `Ricerca confermata, ${count} risultati visualizzati`, true, '', executionTime);
    }
};

export const viewSheetDetails = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();

    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const podsCount = await censusSheetPage.getDetailPodsCount();
    const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID3', 'Visualizza i dettagli delle schede censimento trovate', 'Le informazioni sono complete e corrette', `Dettagli visualizzati: ${podsCount} POD, ${hasCount} aree omogenee`, true, '', executionTime);
    }
};