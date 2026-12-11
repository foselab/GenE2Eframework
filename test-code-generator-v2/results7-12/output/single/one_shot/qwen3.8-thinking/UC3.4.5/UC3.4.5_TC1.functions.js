import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet, verifyCensusSheetListVisible } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetPrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndOpenCensusSheet(page, null);
    await verifyCensusSheetListVisible(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID0', 'Accede alla piattaforma e apre la sezione schede censimento', 'La sezione schede censimento è aperta con la lista visibile', 'Precondizione UC3.4 completata', true, '', executionTime);
    }
};

export const selectDetailOperation = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona l\'operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Pagina di dettaglio visibile con dati generali', true, '', executionTime);
    }
};

export const verifyGeneralDataAndHierarchy = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const podsCount = await censusSheetPage.getDetailPodsCount();
    expect(podsCount).toBeGreaterThanOrEqual(1);

    const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();
    expect(hasCount).toBeGreaterThanOrEqual(1);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica la presenza dei dati generali e della gerarchia dei POD e Aree Omogenee', 'Tutti i dati richiesti sono visualizzati correttamente', `POD: ${podsCount}, Aree Omogenee: ${hasCount}`, true, '', executionTime);
    }
};

export const navigateHierarchy = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Naviga nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione completata, albero POD visibile', true, '', executionTime);
    }
};