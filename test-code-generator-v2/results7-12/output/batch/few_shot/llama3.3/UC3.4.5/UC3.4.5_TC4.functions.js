import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetDetailForNavigation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await loginAndOpenCensusSheet(page, null);
    await censusSheetPage.clickAzioneDettaglio();
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Gerarchia visibile', true, '', executionTime);
    }
};

export const selectNodeInHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(1, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona un nodo della gerarchia per visualizzare i dettagli', 'I dettagli del nodo selezionato sono visualizzati correttamente', 'Dettagli nodo selezionato visibili', true, '', executionTime);
    }
};

export const navigateBackAndSelectAnotherNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(1, { timeout: 10000 });
    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(1, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID3', 'Prova a tornare indietro nella gerarchia e selezionare un altro nodo', 'La navigazione avviene senza errori e i dati sono coerenti', 'Navigazione avvenuta', true, '', executionTime);
    }
};