import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID0', 'Precondition UC3: Autenticazione e apertura sezione schede censimento', 'Sezione schede censimento visibile con campo di ricerca', 'Precondition completata con successo', true, '', executionTime);
    }
};

export const openUploadWindow = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadSchedaModalButton();
    await uploadPage.clickUploadSchedaModalButton();
    await uploadPage.waitForUploadModal();
    await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta con campo file visibile', true, '', executionTime);
    }
};

export const selectValidFile = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.uploadValidSheet();
    await uploadPage.waitForUploadApplyButton();
    await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID2', 'Seleziona il file XML valido con uploadValidSheet', 'Il sistema accetta il file e i parametri', 'File accettato, pulsante Applica disponibile', true, '', executionTime);
    }
};

export const proceedUpload = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.clickUploadApplyButton();
    await uploadPage.waitForUploadSuccess();
    await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID3', 'Procedi all\'upload del file', 'La barra di caricamento appare e il file viene caricato con successo', 'Messaggio di successo upload visibile', true, '', executionTime);
    }
};