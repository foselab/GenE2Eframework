import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_ID0', 'Precondition UC3: autenticazione e apertura sezione schede censimento', 'Utente autenticato e sezione schede censimento visibile', 'Precondition completata', true, '', executionTime);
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
        reporter.addStep('UC3.3_TC2_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Modale di caricamento visibile', true, '', executionTime);
    }
};

export const selectUnsupportedFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.setInputFiles('test-data/unsupported_file.mp3');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_ID2', 'Seleziona un file in formato non supportato (MP3)', 'Il sistema segnala un errore di formato non supportato', 'File MP3 selezionato', true, '', executionTime);
    }
};

export const attemptUploadAndAssertError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);
    const censusPage = new CensusSheetPage(page);

    await uploadPage.waitForUploadApplyButton();
    await uploadPage.clickUploadApplyButton();
    await expect(censusPage.errorMessage).toBeVisible({ timeout: 10000 });
    const errorText = await censusPage.errorMessage.innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_ID3', 'Tenta di procedere all\'upload del file', 'L\'operazione viene bloccata e viene mostrato un messaggio di errore', errorText, true, '', executionTime);
    }
};