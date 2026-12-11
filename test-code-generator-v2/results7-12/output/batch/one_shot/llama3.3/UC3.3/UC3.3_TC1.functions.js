import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginAndAccessDashboard, accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openCensusSheetPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessDashboard(page, null);
    await accessCensusSheetSection(page, null);
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.waitForUploadSchedaModalButton();
    await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID1', 'Apri la pagina delle schede censimento', 'La pagina è visualizzata', 'Pagina visualizzata', true, '', executionTime);
    }
};

export const clickUploadSchedaModalButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.clickUploadSchedaModalButton();
    await censusSheetPage.waitForUploadModal();
    await expect(censusSheetPage.fileInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID2', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const uploadValidSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.uploadValidSheet();
    await censusSheetPage.waitForUploadApplyButton();
    await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID3', 'Seleziona il file XML valido', 'Il sistema accetta il file e i parametri', 'File accettato', true, '', executionTime);
    }
};

export const clickUploadApplyButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.clickUploadApplyButton();
    await censusSheetPage.waitForUploadSuccess();
    await expect(censusSheetPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID4', 'Procedi all\'upload del file', 'La barra di caricamento appare e il file viene caricato con successo', 'File caricato con successo', true, '', executionTime);
    }
};