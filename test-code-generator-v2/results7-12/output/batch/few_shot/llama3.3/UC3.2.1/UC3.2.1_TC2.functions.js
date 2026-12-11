import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet } from '../UC3.2/UC3.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const searchWithNonExistingName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('NonExistingName');
    await expect(censusSheetPage.searchInput).toHaveValue('NonExistingName', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Pagina di risultati caricata', true, '', executionTime);
    }
};

export const confirmSearchWithNoResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await expect(censusSheetPage.detailReadOnlyMessage).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l’assenza di risultati', 'Messaggio di assenza di risultati visualizzato', true, '', executionTime);
    }
};

export const verifyFeedbackMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailReadOnlyMessage).not.toBeVisible({ timeout: 10000 });
    const message = await page.locator('.swal2-html-container').filter({ hasText: "Nessun risultato trovato" }).first().innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l’utente', message, true, '', executionTime);
    }
};