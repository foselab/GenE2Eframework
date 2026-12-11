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
        reporter.addStep('UC3.4.5_TC5_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Gerarchia POD e Aree Omogenee visibile', true, '', executionTime);
    }
};

export const navigateToInvalidNode = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await page.goto(process.env.E2E_CTS_URL + '/censustechsheet/invalid-node-id-99999', { waitUntil: 'domcontentloaded', timeout: 20000 });
    await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID2', 'Inserisci manualmente un ID non valido nella URL per accedere a un nodo non esistente', 'Il sistema visualizza un messaggio di errore indicando che il nodo non esiste', 'Nessun nodo presente nella gerarchia, nodo non trovato', true, '', executionTime);
    }
};

export const verifyNoDataForInvalidNode = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(0, { timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree.locator('.jstree-node')).toHaveCount(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID3', 'Verifica che non ci siano dati visualizzati relativi al nodo inesistente', 'Non sono presenti informazioni relative al nodo', 'Nessun dato POD o Area Omogenea presente', true, '', executionTime);
    }
};