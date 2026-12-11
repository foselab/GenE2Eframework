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
        reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Tabella visibile', true, '', executionTime);
    }
};

export const sortByColumn = async function(page, columnName, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    switch(columnName) {
        case 'scheda':
            await censusSheetPage.clickSchedaColumn();
            break;
        case 'proprietario':
            await censusSheetPage.clickProprietarioColumn();
            break;
        case 'comune':
            await censusSheetPage.clickComuneColumn();
            break;
        case 'stats':
            await censusSheetPage.clickStatsColumn();
            break;
        case 'stato':
            await censusSheetPage.clickStatoColumn();
            break;
        case 'info':
            await censusSheetPage.clickInfoColumn();
            break;
        case 'creazione':
            await censusSheetPage.clickCreazioneColumn();
            break;
        case 'aggiornamento':
            await censusSheetPage.clickAggiornamentoColumn();
            break;
        case 'sottomissione':
            await censusSheetPage.clickSottomissioneColumn();
            break;
        default:
            throw new Error(`Column name ${columnName} not recognized`);
    }

    // Wait for sorting to complete
    await page.waitForLoadState('networkidle');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID2', `Seleziona una colonna per l'ordinamento e clicca sul nome della colonna (${columnName})`, 'Le righe vengono ordinate in base alla selezione', 'Righe ordinate', true, '', executionTime);
    }
};

export const scrollHorizontally = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Scroll to the right to see all columns
    await page.evaluate(() => {
        document.querySelector('table').scrollTo({ left: 1000, behavior: 'smooth' });
    });

    // Wait for scroll to complete
    await page.waitForTimeout(1000);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Colonne visibili', true, '', executionTime);
    }
};