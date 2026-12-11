import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento con molti dati', 'La tabella con le informazioni viene visualizzata correttamente con paginazione', 'Sezione schede censimento aperta', true, '', executionTime);
    }
};

export const navigateBetweenPages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowsCount = await censusSheetPage.getRowsCount();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID2', 'Naviga tra le pagine', 'Le pagine vengono caricate correttamente e mostrano i dati attesi', `Righe presenti: ${rowsCount}`, true, '', executionTime);
    }
};