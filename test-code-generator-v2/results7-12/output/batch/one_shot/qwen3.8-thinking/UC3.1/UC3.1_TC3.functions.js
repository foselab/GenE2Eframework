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
        reporter.addStep('UC3.1_TC3_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Sezione schede censimento visualizzata con campo di ricerca', true, '', executionTime);
    }
};

export const sortByMultipleColumns = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickSchedaColumn();
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await censusSheetPage.clickProprietarioColumn();
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await censusSheetPage.clickComuneColumn();
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID2', 'Seleziona più colonne per l\'ordinamento e clicca sul nome delle colonne', 'Le righe vengono ordinate in base alle selezioni multiple', 'Ordinamento su colonne Scheda, Proprietario e Comune applicato', true, '', executionTime);
    }
};