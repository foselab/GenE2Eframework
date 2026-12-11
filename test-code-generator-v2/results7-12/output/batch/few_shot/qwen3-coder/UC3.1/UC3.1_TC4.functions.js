import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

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

    // First check that pagination exists
    await expect(censusSheetPage.page.locator('.pagination')).toBeVisible({ timeout: 10000 });
    
    // Get the number of pages or just navigate to next page
    const rowsCount = await censusSheetPage.getRowsCount();
    await expect(rowsCount).toBeGreaterThan(0);
    
    // Try to click on pagination controls if they exist
    const paginationItems = await censusSheetPage.page.locator('.pagination li').count();
    if (paginationItems > 0) {
        // Click on the second page if available
        const secondPageButton = censusSheetPage.page.locator('.pagination li').nth(1);
        if (await secondPageButton.isVisible()) {
            await secondPageButton.click();
            await page.waitForLoadState('networkidle');
        }
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID2', 'Naviga tra le pagine', 'Le pagine vengono caricate correttamente e mostrano i dati attesi', `Righe nella tabella: ${rowsCount}`, true, '', executionTime);
    }
};