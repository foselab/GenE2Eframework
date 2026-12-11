import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona l’operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Pagina di dettaglio visibile', true, '', executionTime);
    }
};

export const verifyGeneralDataAndHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const podsCount = await censusSheetPage.getDetailPodsCount();
    const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica la presenza dei dati generali dell’area e della gerarchia dei POD e Aree Omogenee', 'Tutti i dati richiesti sono visualizzati correttamente', `Dati generali visibili, POD: ${podsCount}, Aree Omogenee: ${hasCount}`, true, '', executionTime);
    }
};

export const navigateHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Prova a navigare nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione nella gerarchia completata', true, '', executionTime);
    }
};