import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const openCensusSheetList = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);
    
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusSheetPage.getRowsCount();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', `Righe visibili: ${rowsCount}`, true, '', executionTime);
    }
};

export const clickActionsButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID2', 'Clicca sul tasto azioni di una scheda censimento', 'Viene visualizzata la palette di operazioni disponibili', 'Palette operazioni visibile', true, '', executionTime);
    }
};