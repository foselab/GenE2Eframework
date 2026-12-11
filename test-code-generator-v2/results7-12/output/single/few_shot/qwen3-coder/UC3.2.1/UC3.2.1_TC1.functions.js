import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const enterSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('Abriola');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID1', 'Inserisci un nome valido nella barra di ricerca', 'La pagina di risultati si carica correttamente', 'Parametro di ricerca inserito', true, '', executionTime);
    }
};

export const executeSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle');
    
    // Check that results are displayed
    const hasResults = await censusSheetPage.hasResults();
    await expect(hasResults).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati', 'Risultati di ricerca visibili', true, '', executionTime);
    }
};

export const viewCensusSheetDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Click on the first row to view details
    await censusSheetPage.page.locator('table tbody tr').first().click();
    await censusSheetPage.waitForDetailPage();
    
    // Verify that we are on the detail page and the content is loaded
    const isReadOnly = await censusSheetPage.isDetailReadOnly();
    await expect(isReadOnly).toBe(true);
    
    const hasGeneralData = await censusSheetPage.detailGeneralDataHeading.isVisible();
    await expect(hasGeneralData).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC1_ID3', 'Visualizza i dettagli delle schede censimento trovate', 'Le informazioni sono complete e corrette', 'Dettagli scheda visualizzati', true, '', executionTime);
    }
};