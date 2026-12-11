import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSheetSection = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Sezione schede censimento visualizzata con campo di ricerca', true, '', executionTime);
    }
};

export const cancelSelectedAction = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowsBefore = await censusSheetPage.getRowsCount();

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await censusSheetPage.clickCancelAzioneDelete();

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsAfter = await censusSheetPage.getRowsCount();
    expect(rowsAfter).toBe(rowsBefore);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC5_ID2', 'Seleziona un\'azione e poi annulla la selezione', 'Il sistema annulla l\'azione senza errori', `Azione annullata: righe prima=${rowsBefore}, righe dopo=${rowsAfter}`, true, '', executionTime);
    }
};