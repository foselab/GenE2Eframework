import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID0', 'Precondizione UC3.4', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const selectDetailOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickAzioneDettaglio();
    await census.waitForDetailPage();
    await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona operazione di dettaglio', 'La pagina di dettaglio si apre correttamente', 'Pagina dettaglio aperta', true, '', executionTime);
    }
};

export const verifyGeneralDataAndHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(census.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(census.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    const podsCount = await census.getDetailPodsCount();
    const hasCount = podsCount >= 0;
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica dati generali e gerarchia', 'Tutti i dati richiesti sono visualizzati', `POD count ${podsCount}`, true, '', executionTime);
    }
};

export const navigateHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.clickFirstPod();
    await expect(census.detailAreaTab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Naviga gerarchia POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione eseguita', true, '', executionTime);
    }
};