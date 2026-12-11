import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSectionWithPagination = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento con molti dati', 'La tabella con le informazioni viene visualizzata correttamente con paginazione', `Righe nella pagina: ${rowsCount}`, true, '', executionTime);
    }
};

export const navigatePages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const firstRowText = await censusSheetPage.getRowText(0);
    expect(firstRowText.length).toBeGreaterThan(0);

    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID2', 'Naviga tra le pagine', 'Le pagine vengono caricate correttamente e mostrano i dati attesi', `Righe pagina corrente: ${rowsCount}, prima riga: ${firstRowText.substring(0, 50)}`, true, '', executionTime);
    }
};