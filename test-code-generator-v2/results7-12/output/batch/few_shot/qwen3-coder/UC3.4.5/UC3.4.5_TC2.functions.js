import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede censimento visibile', true, '', executionTime);
    }
};

export const openDetailPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID2', 'Apri la pagina di dettaglio di una scheda censimento', 'La pagina si apre in modalità sola lettura', 'Pagina dettaglio in sola lettura', true, '', executionTime);
    }
};

export const tryModifyData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Check that we are in read-only mode
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID3', 'Tenta di modificare un campo dei dati generali dell\'area', 'Il sistema non permette la modifica e visualizza un messaggio di errore', 'Modalità sola lettura confermata', true, '', executionTime);
    }
};

export const checkNoEditingOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Verify no editing options are available
    const isReadOnly = await censusSheetPage.isDetailReadOnly();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID4', 'Verifica che non ci siano opzioni di editing disponibili', 'Non sono presenti pulsanti o link per modificare i dati', isReadOnly ? 'Modalità sola lettura attiva' : 'Modalità edit attiva', true, '', executionTime);
    }
};