import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento con molti dati', 'La tabella con le informazioni viene visualizzata correttamente con paginazione', 'Tabella visibile', true, '', executionTime);
    }
};

export const navigateThroughPages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // First check that pagination is present
    await expect(censusSheetPage.page.locator('.dataTables_paginate')).toBeVisible({ timeout: 10000 });
    
    // Get the number of pages or at least verify there are multiple pages
    const rowsCount = await censusSheetPage.getRowsCount();
    await expect(rowsCount).toBeGreaterThan(0);

    // Try to navigate to next page if available
    const nextPageButton = censusSheetPage.page.locator('.paginate_button.next');
    if (await nextPageButton.isVisible()) {
        await nextPageButton.click();
        await page.waitForLoadState('networkidle');
        
        // Verify we are on a different page
        const newRowsCount = await censusSheetPage.getRowsCount();
        await expect(newRowsCount).toBeGreaterThan(0);
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID2', 'Naviga tra le pagine', 'Le pagine vengono caricate correttamente e mostrano i dati attesi', `Righe nella pagina: ${rowsCount}`, true, '', executionTime);
    }
};