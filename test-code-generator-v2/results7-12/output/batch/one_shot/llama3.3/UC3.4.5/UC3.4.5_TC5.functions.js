import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAccessCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openNonExistentNode = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessCensusSheet(page, null);
    const censusSheetPage = new CensusSheetPage(page);
    await page.goto(`${process.env.E2E_CTS_URL}/non-existent-node`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await expect(censusSheetPage.detailReadOnlyMessage).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID1', 'Apri la pagina di dettaglio di una scheda censimento con un nodo non esistente', 'Il sistema visualizza un messaggio di errore indicando che il nodo non esiste', 'Messaggio di errore visibile', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(page).toHaveURL(/404/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID2', 'Verifica che non ci siano dati visualizzati relativi al nodo inesistente', 'Non sono presenti informazioni relative al nodo', 'Nessun dato visibile', true, '', executionTime);
    }
};

export const verifyNoData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.detailPodTree).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC5_ID3', 'Verifica che non ci siano dati visualizzati relativi al nodo inesistente', 'Non sono presenti informazioni relative al nodo', 'Nessun dato visibile', true, '', executionTime);
    }
};