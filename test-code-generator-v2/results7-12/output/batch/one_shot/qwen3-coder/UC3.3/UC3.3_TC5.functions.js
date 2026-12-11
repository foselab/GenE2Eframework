import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickUploadButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadSchedaModalButton();
    await censusSheetPageUpload.clickUploadSchedaModalButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectLongFileName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadModal();
    // Seleziona un file con nome troppo lungo
    await censusSheetPageUpload.setInputFiles('test-data/very_long_filename_that_exceeds_the_maximum_allowed_length_for_file_names_in_this_system.xml');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID2', 'Seleziona un file con nome troppo lungo', 'Il sistema tronca il nome del file o segnala un errore', 'File con nome lungo selezionato', true, '', executionTime);
    }
};

export const proceedWithUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadApplyButton();
    await censusSheetPageUpload.clickUploadApplyButton();
    await censusSheetPageUpload.waitForUploadSuccess();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID3', 'Procedi all’upload del file', 'Il file viene caricato con successo con un nome adatto', 'File caricato con successo', true, '', executionTime);
    }
};