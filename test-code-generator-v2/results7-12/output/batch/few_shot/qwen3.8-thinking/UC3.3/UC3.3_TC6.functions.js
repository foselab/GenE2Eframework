import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC6_ID0', 'Precondition UC3: autenticazione e apertura sezione schede censimento', 'Utente autenticato e sezione schede censimento visibile', 'Precondition completata', true, '', executionTime);
    }
};

export const openUploadModal = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadSchedaModalButton();
    await uploadPage.clickUploadSchedaModalButton();
    await uploadPage.waitForUploadModal();
    await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC6_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Modale di caricamento visibile', true, '', executionTime);
    }
};

export const selectSpecialCharsFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.setInputFiles('test-data/@,#,$_special_characters_in_filename.xml');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC6_ID2', 'Seleziona un file con caratteri speciali nel nome', 'Il sistema gestisce correttamente i caratteri speciali', 'File con caratteri speciali selezionato', true, '', executionTime);
    }
};

export const proceedWithUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadApplyButton();
    await uploadPage.clickUploadApplyButton();
    await uploadPage.waitForUploadSuccess();
    await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC6_ID3', 'Procedi all\'upload del file', 'Il file viene caricato con successo', 'Messaggio di successo visibile', true, '', executionTime);
    }
};