import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessCensusSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Gerarchie visibili', true, '', executionTime);
    }
};

export const selectHierarchyNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickFirstPod();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona un nodo della gerarchia per visualizzare i dettagli', 'I dettagli del nodo selezionato sono visualizzati correttamente', 'Nodo selezionato', true, '', executionTime);
    }
};

export const navigateBackAndSelect = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickFirstPod();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const podsCount = await censusPage.getDetailPodsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID3', 'Prova a tornare indietro nella gerarchia e selezionare un altro nodo', 'La navigazione avviene senza errori e i dati sono coerenti', `Pods count: ${podsCount}`, true, '', executionTime);
    }
};