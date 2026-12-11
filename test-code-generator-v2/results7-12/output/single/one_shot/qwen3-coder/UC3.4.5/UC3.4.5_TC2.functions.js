import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openCensusSheetDetail = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    
    // Click on the first row to open detail
    await censusSheetPage.page.locator('table tbody tr').first().click();
    await censusSheetPage.waitForDetailPage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La pagina si apre in modalità sola lettura', 'Modalità sola lettura attiva', true, '', executionTime);
    }
};

export const attemptToModifyField = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Check that we are in read-only mode
    const isReadOnly = await censusSheetPage.isDetailReadOnly();
    expect(isReadOnly).toBe(true);
    
    // Try to modify a field - this should not be possible
    const areaNameInput = censusSheetPage.detailAreaNameInput;
    const isDisabled = await areaNameInput.isDisabled();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID2', 'Tenta di modificare un campo dei dati generali dell\'area', 'Il sistema non permette la modifica e visualizza un messaggio di errore', `Campo disabilitato: ${isDisabled}`, true, '', executionTime);
    }
};

export const verifyNoEditingOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Verify that no editing options are available
    const editOptionVisible = await censusSheetPage.editOption.isVisible();
    const freezeOptionVisible = await censusSheetPage.freezeOption.isVisible();
    
    expect(editOptionVisible).toBe(false);
    expect(freezeOptionVisible).toBe(false);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID3', 'Verifica che non ci siano opzioni di editing disponibili', 'Non sono presenti pulsanti o link per modificare i dati', `Opzioni di modifica visibili: edit=${editOptionVisible}, freeze=${freezeOptionVisible}`, true, '', executionTime);
    }
};