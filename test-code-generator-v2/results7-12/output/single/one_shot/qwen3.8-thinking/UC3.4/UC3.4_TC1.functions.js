import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const loginAndOpenCensusSheet = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await openCensusSheetSection(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID0', 'Accede alla piattaforma e apre la sezione schede censimento', 'La sezione schede censimento è aperta', 'Precondizione UC3 completata', true, '', executionTime);
    }
};

export const verifyCensusSheetListVisible = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.hasResults();
    const rowsCount = await censusSheetPage.getRowsCount();
    expect(rowsCount).toBeGreaterThanOrEqual(1);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', `Righe visibili: ${rowsCount}`, true, '', executionTime);
    }
};

export const clickAzioniAndVerifyPalette = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID2', 'Clicca sul tasto azioni di una scheda censimento', 'Viene visualizzata la palette di operazioni disponibili', 'Palette di operazioni visibile', true, '', executionTime);
    }
};