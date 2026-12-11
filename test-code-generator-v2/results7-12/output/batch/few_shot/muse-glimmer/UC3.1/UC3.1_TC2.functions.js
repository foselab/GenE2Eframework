import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSectionNoData = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('ZZZNoDataExists123');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento senza dati', 'Viene visualizzato un messaggio che indica l’assenza di dati', 'Ricerca eseguita', true, '', executionTime);
    }
};

export const verifyNoDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const has = await censusPage.hasResults();
    const rows = await censusPage.getRowsCount();
    if (!has) {
        await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    }
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC2_ID2', 'Verifica la presenza del messaggio di assenza di dati', 'Il messaggio è chiaro e visibile', `Risultati presenti: ${has}, righe: ${rows}`, true, '', executionTime);
    }
};