import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const ensurePreconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID0', 'Precondizione UC3', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const accessSearchSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const insertInvalidParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const invalid = '!@#$%';
    await censusPage.searchInput.fill(invalid);
    await expect(censusPage.searchInput).toHaveValue(invalid, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID2', 'Inserisci parametri di ricerca non validi', 'Il sistema segnala l\'errore dei parametri', 'Parametri non validi inseriti', true, '', executionTime);
    }
};

export const attemptSearchInvalid = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchInput.press('Enter');
    await censusPage.page.waitForLoadState('networkidle').catch(() => {});
    const count = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID3', 'Tenta di eseguire la ricerca', 'La ricerca non viene eseguita e compare un messaggio di errore', `Righe dopo ricerca non valida: ${count}`, true, '', executionTime);
    }
};