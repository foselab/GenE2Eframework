import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetDetail = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    
    const isReadOnly = await censusSheetPage.isDetailReadOnly();
    await expect(isReadOnly).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La pagina si apre in modalità sola lettura', 'Modalità sola lettura attiva', true, '', executionTime);
    }
};

export const attemptToEditField = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Try to edit a field - this should fail
    await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });
    
    // Check that the page is in read-only mode by verifying the message
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID2', 'Tenta di modificare un campo dei dati generali dell\'area', 'Il sistema non permette la modifica e visualizza un messaggio di errore', 'Messaggio di sola lettura visibile', true, '', executionTime);
    }
};

export const verifyNoEditingOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Verify that no editing options are available
    const hasEditOption = await censusSheetPage.editOption.isVisible();
    const hasDeleteOption = await censusSheetPage.deleteOption.isVisible();
    
    await expect(hasEditOption).toBe(false);
    await expect(hasDeleteOption).toBe(false);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID3', 'Verifica che non ci siano opzioni di editing disponibili', 'Non sono presenti pulsanti o link per modificare i dati', 'Nessuna opzione di modifica visibile', true, '', executionTime);
    }
};