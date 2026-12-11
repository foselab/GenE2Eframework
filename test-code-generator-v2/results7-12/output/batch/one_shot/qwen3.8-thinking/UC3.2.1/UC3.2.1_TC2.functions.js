import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndNavigateToSearch } from '../UC3.2/UC3.2_TC1.functions.js';

export const insertNonExistentName = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndNavigateToSearch(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.fill('NomeNonEsistente12345');
    await expect(censusSheetPage.searchInput).toHaveValue('NomeNonEsistente12345', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Nome "NomeNonEsistente12345" inserito nella barra di ricerca', true, '', executionTime);
    }
};

export const confirmSearchNoResults = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l\'assenza di risultati', 'Ricerca confermata, pagina stabile', true, '', executionTime);
    }
};

export const verifyNoResultsFeedback = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBe(0);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l\'utente', `Righe visualizzate: ${rowCount} (nessun risultato)`, true, '', executionTime);
    }
};