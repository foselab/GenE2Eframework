import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_PRE', 'Precondition UC3.2', 'Autenticazione e apertura sezione', 'Precondition eseguita', true, '', executionTime);
    }
};

export const insertValidName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchInput.fill('Abriola');
    await expect(censusPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID1', 'Inserisci un nome valido nella barra di ricerca', 'La pagina di risultati si carica correttamente', 'Valore inserito: Abriola', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('Abriola');
    const has = await censusPage.hasResults();
    await expect(has).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati', `Risultati presenti: ${has}`, true, '', executionTime);
    }
};

export const viewDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID3', 'Visualizza i dettagli delle schede censimento trovate', 'Le informazioni sono complete e corrette', 'Dettaglio visibile', true, '', executionTime);
    }
};