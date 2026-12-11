import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const clickUploadButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.waitForUploadSchedaModalButton();
    await censusSheetPage.clickUploadSchedaModalButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectValidFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadModal();
    await censusSheetUploadPage.uploadValidSheet();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID2', 'Seleziona il file XML valido', 'Il sistema accetta il file e i parametri', 'File XML selezionato', true, '', executionTime);
    }
};

export const proceedWithUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadApplyButton();
    await censusSheetUploadPage.clickUploadApplyButton();
    await censusSheetUploadPage.waitForUploadSuccess();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID3', 'Procedi all\'upload del file', 'La barra di caricamento appare e il file viene caricato con successo', 'File caricato con successo', true, '', executionTime);
    }
};