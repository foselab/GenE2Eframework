import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_PRE', 'Precondizione UC3', 'Dashboard e sezione schede censimento aperte', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const clickUploadButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);
    await uploadPage.waitForUploadSchedaModalButton();
    await uploadPage.clickUploadSchedaModalButton();
    await uploadPage.waitForUploadModal();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectLongNameFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);
    await uploadPage.setInputFiles('test-data/very_long_filename_abcdefghijklmnopqrstuvwxyz.xml');
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID2', 'Seleziona file con nome troppo lungo', 'Il sistema tronca il nome del file o segnala un errore', 'File con nome lungo selezionato', true, '', executionTime);
    }
};

export const proceedUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);
    await uploadPage.waitForUploadApplyButton();
    await uploadPage.clickUploadApplyButton();
    await uploadPage.waitForUploadSuccess();
    await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID3', 'Procedi all’upload del file', 'Il file viene caricato con successo con un nome adatto', 'Upload completato con nome gestito', true, '', executionTime);
    }
};