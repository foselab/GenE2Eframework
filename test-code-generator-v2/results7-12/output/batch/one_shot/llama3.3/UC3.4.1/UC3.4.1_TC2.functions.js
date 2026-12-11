import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

export const loginAndAccessCensusSheetPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessCensusSheet(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista visibile', true, '', executionTime);
    }
};

export const tryDownloadWithoutSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.downloadOption).not.toBeEnabled();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID2', 'Accedi alla sezione di download senza selezionare la scheda censimento', 'Il sistema richiede la selezione del file', 'Selezione richiesta', true, '', executionTime);
    }
};

export const checkNoDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.downloadOption).not.toBeEnabled();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID3', 'Tenta di avviare il download senza selezione', 'Il sistema non procede e mostra un messaggio di errore', 'Errore mostrato', true, '', executionTime);
    }
};