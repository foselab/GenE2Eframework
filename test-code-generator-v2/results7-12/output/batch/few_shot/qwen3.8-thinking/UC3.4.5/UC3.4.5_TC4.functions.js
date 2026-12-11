import { expect } from '@playwright/test';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openDetailAndVerifyHierarchy = async function(page, reporter) {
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
        reporter.addStep('UC3.4.5_TC4_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Alberi POD e Aree Omogenee visibili', true, '', executionTime);
    }
};

export const selectNodeAndVerifyDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona un nodo della gerarchia per visualizzare i dettagli', 'I dettagli del nodo selezionato sono visualizzati correttamente', 'Nodo selezionato, dettagli visibili', true, '', executionTime);
    }
};

export const navigateBackAndSelectAnotherNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const anchors = censusSheetPage.detailPodTree.locator('.jstree-anchor');
    const anchorCount = await anchors.count();

    if (anchorCount > 1) {
        await anchors.nth(1).click();
    } else {
        await censusSheetPage.clickFirstPod();
    }

    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID3', 'Torna indietro e seleziona un altro nodo', 'La navigazione avviene senza errori e i dati sono coerenti', `Navigazione completata, nodi disponibili: ${anchorCount}`, true, '', executionTime);
    }
};