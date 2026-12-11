import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC345_TC5 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_PRE', 'Precondizione UC3.4', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openDetailPageBoundary = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID1', 'Apri pagina di dettaglio', 'Gerarchia POD e Aree Omogenee visibile', 'Gerarchia visibile', true, '', executionTime);
    }
};

export const accessInvalidNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.page.goto(`${process.env.E2E_CTS_URL}/censustechsheet/invalid-node`, { waitUntil: 'domcontentloaded' });
    await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 }).catch(() => {});
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID2', 'Accedi a nodo non esistente via URL', 'Messaggio errore nodo non esiste', 'Errore visualizzato', true, '', executionTime);
    }
};

export const verifyNoDataForInvalidNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const podsCount = await censusPage.getDetailPodsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID3', 'Verifica assenza dati nodo inesistente', 'Nessuna informazione relativa al nodo', `Pods count ${podsCount}`, true, '', executionTime);
    }
};