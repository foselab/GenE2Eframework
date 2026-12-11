import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Tabella visualizzata', true, '', executionTime);
    }
};

export const searchTerm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('Abriola');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const has = await censusPage.hasResults();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC5_ID2', 'Inserisci un termine di ricerca e premi il pulsante di ricerca', 'I risultati della ricerca vengono visualizzati correttamente', `Risultati presenti: ${has}`, true, '', executionTime);
    }
};