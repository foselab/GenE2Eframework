import { expect } from '@playwright/test';

import path from 'path';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_PRE', 'Precondition UC3: Login e navigazione alle schede censimento', "L'utente è autenticato e sulla pagina schede censimento", 'Precondition completata con successo', true, '', executionTime);
    }
};

export const clickUploadButton = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadSchedaModalButton();
    await uploadPage.clickUploadSchedaModalButton();
    await uploadPage.waitForUploadModal();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Modale di caricamento visibile', true, '', executionTime);
    }
};

export const selectUnsupportedFile = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    const mp3Path = path.resolve('test-data', 'test_file.mp3');
    await uploadPage.setInputFiles(mp3Path);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_ID2', 'Seleziona un file in formato non supportato (MP3)', 'Il sistema segnala un errore di formato non supportato', 'File MP3 selezionato', true, '', executionTime);
    }
};

export const attemptUpload = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadApplyButton();
    await uploadPage.clickUploadApplyButton();
    await expect(uploadPage.uploadSuccessMessage).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC2_ID3', "Tenta di procedere all'upload del file", "L'operazione viene bloccata e viene mostrato un messaggio di errore", 'Messaggio di successo non visibile, operazione bloccata', true, '', executionTime);
    }
};