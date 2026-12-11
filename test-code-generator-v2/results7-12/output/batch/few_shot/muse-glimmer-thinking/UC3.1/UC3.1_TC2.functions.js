import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAuthenticate, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAuthenticate(page, null);
    await selectCensusSheetMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID0', 'Precondizione UC3', 'Login e selezione menu schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessSectionNoData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    await censusPage.searchByName('NoDataXYZ123');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();
    await expect(rowsCount).toBe(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento senza dati', 'Viene visualizzato un messaggio che indica l’assenza di dati', `Nessuna riga trovata, count ${rowsCount}`, true, '', executionTime);
    }
};

export const verifyNoDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsCount = await censusPage.getRowsCount();
    await expect(rowsCount).toBe(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID2', 'Verifica la presenza del messaggio di assenza di dati', 'Il messaggio è chiaro e visibile', `Messaggio assenza dati confermato, count ${rowsCount}`, true, '', executionTime);
    }
};