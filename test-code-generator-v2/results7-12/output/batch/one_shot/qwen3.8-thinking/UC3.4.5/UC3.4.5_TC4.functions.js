import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailAndVerifyHierarchy = async function (page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Gerarchia POD e Aree Omogenee visibile', true, '', executionTime);
    }
};

export const selectNodeAndVerifyDetails = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona un nodo della gerarchia per visualizzare i dettagli', 'I dettagli del nodo selezionato sono visualizzati correttamente', 'Nodo POD selezionato, tab area visibile', true, '', executionTime);
    }
};

export const navigateBackAndSelectAnother = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.detailHomogeneousAreaTree.locator('.jstree-anchor').first().click();
    await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID3', 'Torna indietro nella gerarchia e seleziona un altro nodo', 'La navigazione avviene senza errori e i dati sono coerenti', 'Nodo Area Omogenea selezionato, tab area visibile', true, '', executionTime);
    }
};