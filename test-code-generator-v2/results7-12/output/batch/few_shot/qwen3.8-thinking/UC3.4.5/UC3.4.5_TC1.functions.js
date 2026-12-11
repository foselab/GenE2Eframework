import { expect } from '@playwright/test';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openDetailPage = async function(page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona l\'operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Pagina di dettaglio aperta con dati generali visibili', true, '', executionTime);
    }
};

export const verifyGeneralDataAndHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const podsCount = await censusSheetPage.getDetailPodsCount();
    const areasCount = await censusSheetPage.getDetailHomogeneousAreasCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica la presenza dei dati generali e della gerarchia', 'Tutti i dati richiesti sono visualizzati correttamente', `Dati generali visibili, POD: ${podsCount}, Aree Omogenee: ${areasCount}`, true, '', executionTime);
    }
};

export const navigateHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Prova a navigare nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione completata, alberi ancora visibili', true, '', executionTime);
    }
};