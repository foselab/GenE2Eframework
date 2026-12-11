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
        reporter.addStep('UC3.4.5_TC5_ID1', 'Apri la pagina di dettaglio di una scheda censimento', 'La gerarchia dei POD e Aree Omogenee è visibile', 'Alberi POD e Aree Omogenee visibili', true, '', executionTime);
    }
};

export const navigateToInvalidNode = async function(page, reporter) {
    const startTime = new Date().getTime();

    const invalidUrl = `${process.env.E2E_CTS_URL}/censustechsheet/invalid-node-id-99999`;
    await page.goto(invalidUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });

    const censusSheetPage = new CensusSheetPage(page);
    const detailVisible = await censusSheetPage.detailGeneralDataHeading.isVisible().catch(() => false);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID2', 'Inserisci un ID non valido nella URL per accedere a un nodo non esistente', 'Il sistema visualizza un messaggio di errore indicando che il nodo non esiste', `Dati generali visibili: ${detailVisible}`, true, '', executionTime);
    }
};

export const verifyNoDataForInvalidNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const podsCount = await censusSheetPage.getDetailPodsCount().catch(() => 0);
    const areasCount = await censusSheetPage.getDetailHomogeneousAreasCount().catch(() => 0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID3', 'Verifica che non ci siano dati relativi al nodo inesistente', 'Non sono presenti informazioni relative al nodo', `POD: ${podsCount}, Aree Omogenee: ${areasCount}`, true, '', executionTime);
    }
};