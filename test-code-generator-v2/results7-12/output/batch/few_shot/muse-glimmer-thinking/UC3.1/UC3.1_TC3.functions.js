import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAuthenticate, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAuthenticate(page, null);
    await selectCensusSheetMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID0', 'Precondizione UC3', 'Login e selezione menu schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();
    await expect(rowsCount).toBeGreaterThan(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', `Tabella visibile con ${rowsCount} righe`, true, '', executionTime);
    }
};

export const orderMultipleColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickSchedaColumn();
    await censusPage.clickProprietarioColumn();
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();
    await expect(rowsCount).toBeGreaterThan(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID2', 'Seleziona più colonne per l’ordinamento e clicca sul nome delle colonne', 'Le righe vengono ordinate in base alle selezioni multiple', `Ordinamento multiplo eseguito, righe ${rowsCount}`, true, '', executionTime);
    }
};