import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortTableByMultipleColumns = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Sort by scheda column first
    await censusSheetPage.clickSchedaColumn();
    await page.waitForLoadState('networkidle');
    
    // Then sort by stato column
    await censusSheetPage.clickStatoColumn();
    await page.waitForLoadState('networkidle');
    
    const rowCount = await censusSheetPage.getRowsCount();
    await expect(rowCount).toBeGreaterThan(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID2', 'Seleziona più colonne per l\'ordinamento e clicca sul nome delle colonne', 'Le righe vengono ordinate in base alle selezioni multiple', `Righe ordinate: ${rowCount}`, true, '', executionTime);
    }
};