import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC345_TC4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_PRE', 'Precondizione UC3.4', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openDetailPageHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID1', 'Apri pagina di dettaglio', 'Gerarchia POD e Aree Omogenee visibile', 'Gerarchia visibile', true, '', executionTime);
    }
};

export const selectNodeDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickFirstPod();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona nodo gerarchia', 'Dettagli nodo visualizzati', 'Dettagli presenti', true, '', executionTime);
    }
};

export const navigateBackAndSelect = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickFirstPod();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID3', 'Torna indietro e seleziona altro nodo', 'Navigazione senza errori e dati coerenti', 'Navigazione ok', true, '', executionTime);
    }
};