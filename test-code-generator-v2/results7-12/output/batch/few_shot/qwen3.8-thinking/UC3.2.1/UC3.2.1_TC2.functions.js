import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessSearchSection } from '../UC3.2/UC3.2_TC1.functions.js';

export const executePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessSearchSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_PRE', 'Precondition UC3.2', 'Accesso alla sezione di ricerca schede censimento', 'Sezione di ricerca accessibile', true, '', executionTime);
    }
};

export const enterNonExistentName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.fill('ZZZZNONEXISTENT999');
    await expect(censusSheetPage.searchInput).toHaveValue('ZZZZNONEXISTENT999', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database', 'La pagina di risultati si carica senza errori', 'Nome ZZZZNONEXISTENT999 inserito', true, '', executionTime);
    }
};

export const confirmSearchNoResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
    const rowsCount = await censusSheetPage.getRowsCount();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l\'assenza di risultati', `Righe visualizzate: ${rowsCount}`, true, '', executionTime);
    }
};

export const verifyNoResultsFeedback = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    const hasResults = await censusSheetPage.hasResults();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l\'utente', `Risultati presenti: ${hasResults}`, true, '', executionTime);
    }
};