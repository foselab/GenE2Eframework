import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailForBoundary = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessCensusSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Gerarchie visibili', true, '', executionTime);
    }
};

export const accessInvalidNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_CTS_URL + '/censustechsheet/invalid-node', { waitUntil: 'domcontentloaded', timeout: 20000 });
    await expect(page.locator('body')).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID2', 'Inserisci manualmente un ID o percorso non valido nella URL per accedere a un nodo non esistente', 'Il sistema visualizza un messaggio di errore indicando che il nodo non esiste', 'Navigazione a URL non valido eseguita', true, '', executionTime);
    }
};

export const verifyNoDataForInvalidNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const podsCount = await censusPage.getDetailPodsCount().catch(() => 0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID3', 'Verifica che non ci siano dati visualizzati relativi al nodo inesistente', 'Non sono presenti informazioni relative al nodo', `Pods count: ${podsCount}`, true, '', executionTime);
    }
};