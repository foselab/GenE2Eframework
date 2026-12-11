import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const openUploadModal = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadSchedaModalButton();
    await uploadPage.clickUploadSchedaModalButton();
    await uploadPage.waitForUploadModal();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectValidXmlFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.uploadValidSheet();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID2', 'Seleziona il file XML valido', 'Il sistema accetta il file e i parametri', 'File XML valido selezionato', true, '', executionTime);
    }
};

export const proceedWithUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadApplyButton();
    await uploadPage.clickUploadApplyButton();
    await uploadPage.waitForUploadSuccess();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID3', 'Procedi all’upload del file', 'La barra di caricamento appare e il file viene caricato con successo', 'Upload completato con successo', true, '', executionTime);
    }
};