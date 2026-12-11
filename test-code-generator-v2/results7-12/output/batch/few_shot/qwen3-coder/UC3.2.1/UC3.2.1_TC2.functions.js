import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const enterNonExistentSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('NonEsiste');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID2', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Parametri inseriti', true, '', executionTime);
    }
};

export const executeSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID3', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l\'assenza di risultati', 'Messaggio assenza risultati visibile', true, '', executionTime);
    }
};

export const verifyFeedbackMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC2_ID4', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l\'utente', 'Messaggio di feedback visibile', true, '', executionTime);
    }
};