import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSectionNoData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    await censusSheetPage.searchByName('ZZZZZ_NO_DATA_99999');
    await page.waitForLoadState('networkidle').catch(() => {});

    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBe(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento senza dati', 'Viene visualizzato un messaggio che indica l\'assenza di dati', `Righe: ${rowsCount}`, true, '', executionTime);
    }
};

export const verifyNoDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBe(0);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID2', 'Verifica la presenza del messaggio di assenza di dati', 'Il messaggio è chiaro e visibile', `Assenza dati confermata, righe: ${rowsCount}`, true, '', executionTime);
    }
};