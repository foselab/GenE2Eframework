import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSection, clickActionButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const ensurePreconditionUC34 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.open();
    await accessCensusSheetSection(page, null);
    await clickActionButton(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID0', 'Precondizione UC3.4', 'Sezione schede censimento accessibile', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const selectDetailOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Dettaglio aperto, messaggio sola lettura visibile', true, '', executionTime);
    }
};

export const verifyDetailDataPresence = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    const podsCount = await censusSheetPage.getDetailPodsCount();
    const areasCount = await censusSheetPage.getDetailHomogeneousAreasCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica presenza dati generali e gerarchie', 'Tutti i dati richiesti sono visualizzati correttamente', `Dati generali visibili, POD: ${podsCount}, Aree omogenee: ${areasCount}`, true, '', executionTime);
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
        reporter.addStep('UC3.4.5_TC1_ID3', 'Prova a navigare nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Albero POD cliccato, alberi visibili', true, '', executionTime);
    }
};