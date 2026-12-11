import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetAndVerifyList } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetPrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await openCensusSheetAndVerifyList(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID0', 'Precondition UC3.4: accesso alla sezione schede censimento', 'La lista delle schede censimento è visibile', 'Sezione schede censimento aperta con campo di ricerca', true, '', executionTime);
    }
};

export const selectDetailOperation = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona l\'operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Pagina dettaglio aperta con messaggio sola lettura visibile', true, '', executionTime);
    }
};

export const verifyDetailData = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const podsCount = await censusSheetPage.getDetailPodsCount();
    const haCount = await censusSheetPage.getDetailHomogeneousAreasCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica la presenza dei dati generali e della gerarchia POD e Aree Omogenee', 'Tutti i dati richiesti sono visualizzati correttamente', `Dati Generali visibile, POD: ${podsCount} nodi, Aree Omogenee: ${haCount} nodi`, true, '', executionTime);
    }
};

export const navigatePodHierarchy = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Naviga nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione completata, alberi POD e Aree Omogenee ancora visibili', true, '', executionTime);
    }
};