import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessCensusSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID1', 'Precondizione UC3.4', 'Sezione schede censimento accessibile', 'Sezione accessibile', true, '', executionTime);
    }
};

export const accessDownloadWithoutSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioniButton();
    await expect(censusPage.actionDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID2', 'Accedi a sezione download senza selezione', 'Il sistema richiede la selezione del file', 'Selezione richiesta', true, '', executionTime);
    }
};

export const attemptDownloadWithoutSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDownload();
    await expect(censusPage.errorMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID3', 'Tenta download senza selezione', 'Il sistema non procede e mostra errore', 'Errore visualizzato', true, '', executionTime);
    }
};