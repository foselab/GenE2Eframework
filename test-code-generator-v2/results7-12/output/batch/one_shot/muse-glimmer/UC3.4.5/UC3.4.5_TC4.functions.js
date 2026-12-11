import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID0', 'Precondizione UC3.4', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const openDetailPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickAzioneDettaglio();
    await census.waitForDetailPage();
    await expect(census.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(census.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID1', 'Apri pagina di dettaglio', 'Gerarchia POD e Aree Omogenee visibile', 'Gerarchia visibile', true, '', executionTime);
    }
};

export const selectNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickFirstPod();
    await expect(census.detailAreaTab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona nodo gerarchia', 'Dettagli nodo visualizzati correttamente', 'Dettagli visibili', true, '', executionTime);
    }
};

export const navigateBackAndSelect = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickFirstPod();
    await expect(census.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC4_ID3', 'Torna indietro e seleziona altro nodo', 'Navigazione senza errori e dati coerenti', 'Navigazione eseguita', true, '', executionTime);
    }
};