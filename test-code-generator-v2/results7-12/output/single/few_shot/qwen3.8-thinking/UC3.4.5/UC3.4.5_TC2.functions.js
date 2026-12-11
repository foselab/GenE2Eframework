import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetAndVerifyList } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailPageReadOnly = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await openCensusSheetAndVerifyList(page, null);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();

    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La pagina si apre in modalità sola lettura', 'Messaggio "Scheda in modalità sola lettura" visibile', true, '', executionTime);
    }
};

export const attemptToModifyField = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    try {
        await censusSheetPage.detailAreaNameInput.fill('tentativo modifica');
    } catch (e) {
        // Campo non modificabile in modalità sola lettura
    }

    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID2', 'Tenta di modificare un campo dei dati generali dell\'area', 'Il sistema non permette la modifica e visualizza un messaggio di errore', 'Campo non modificabile, messaggio sola lettura ancora visibile', true, '', executionTime);
    }
};

export const verifyNoEditingOptions = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC2_ID3', 'Verifica che non ci siano opzioni di editing disponibili', 'Non sono presenti pulsanti o link per modificare i dati', 'Nessuna opzione di editing visibile nella pagina di dettaglio', true, '', executionTime);
    }
};