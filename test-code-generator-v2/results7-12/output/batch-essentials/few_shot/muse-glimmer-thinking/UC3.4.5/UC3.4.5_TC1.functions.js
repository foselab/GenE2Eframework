import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC345_TC1 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_PRE', 'Precondizione UC3.4', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const selectDetailOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona operazione di dettaglio', 'Pagina di dettaglio aperta correttamente', 'Dettaglio visibile', true, '', executionTime);
    }
};

export const verifyGeneralDataAndHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica dati generali e gerarchie', 'Dati richiesti visualizzati', 'Dati presenti', true, '', executionTime);
    }
};

export const navigateHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickFirstPod();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Naviga gerarchia POD e Aree Omogenee', 'Navigazione senza errori', 'Navigazione ok', true, '', executionTime);
    }
};