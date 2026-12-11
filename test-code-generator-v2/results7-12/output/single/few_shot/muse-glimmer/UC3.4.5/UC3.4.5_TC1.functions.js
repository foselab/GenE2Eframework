import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectDetailOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await censusPage.open();
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona l\'operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Pagina dettaglio aperta', true, '', executionTime);
    }
};

export const verifyDetailDataPresence = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const podsCount = await censusPage.getDetailPodsCount();
    const hasCount = await censusPage.getDetailHomogeneousAreasCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica presenza dati generali e gerarchie', 'Tutti i dati richiesti sono visualizzati correttamente', `Dati generali visibili, POD ${podsCount}, Aree ${hasCount}`, true, '', executionTime);
    }
};

export const navigateHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);

    await censusPage.clickFirstPod();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Naviga nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione POD eseguita', true, '', executionTime);
    }
};