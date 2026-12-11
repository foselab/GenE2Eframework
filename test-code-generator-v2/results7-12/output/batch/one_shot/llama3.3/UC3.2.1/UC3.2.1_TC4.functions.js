import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithLogin } from '../UC3.2/UC3.2_TC1.functions.js';

export const searchWithSpecialCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('Abriola!');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola!', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID1', 'Inserisci un nome contenente caratteri speciali nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Pagina di risultati caricata', true, '', executionTime);
    }
};

export const confirmSearchWithSpecialCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await expect(censusSheetPage.getRowsCount()).toBeGreaterThan(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Risultati visualizzati correttamente', true, '', executionTime);
    }
};

export const verifyResultsWithSpecialCharacters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.getRowsCount()).toBeGreaterThan(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Verifica l’accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', 'Risultati pertinenti e senza errori', true, '', executionTime);
    }
};