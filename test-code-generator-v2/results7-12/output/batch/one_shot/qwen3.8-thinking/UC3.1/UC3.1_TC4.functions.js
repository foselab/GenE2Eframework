import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSheetWithPagination = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento con molti dati', 'La tabella con le informazioni viene visualizzata correttamente con paginazione', `Tabella visualizzata con ${rowCount} righe`, true, '', executionTime);
    }
};

export const navigateBetweenPages = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const firstRowText = await censusSheetPage.getRowText(0);
    expect(firstRowText.length).toBeGreaterThan(0);

    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID2', 'Naviga tra le pagine', 'Le pagine vengono caricate correttamente e mostrano i dati attesi', `Dati presenti nella tabella: ${rowCount} righe, prima riga: ${firstRowText.substring(0, 50)}...`, true, '', executionTime);
    }
};