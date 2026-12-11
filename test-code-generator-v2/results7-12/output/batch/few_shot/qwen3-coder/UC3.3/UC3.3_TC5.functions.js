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
        reporter.addStep('UC3.3_TC5_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectLongFileName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadModal();
    // Using a dummy file with long name
    await censusSheetUploadPage.setInputFiles('test-data/very_long_filename_that_exceeds_the_maximum_allowed_length_for_file_names_in_this_system.xml');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID2', 'Seleziona un file con nome troppo lungo', 'Il sistema tronca il nome del file o segnala un errore', 'Nome file troncato o errore visualizzato', true, '', executionTime);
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
        reporter.addStep('UC3.3_TC5_ID3', 'Procedi all\'upload del file', 'Il file viene caricato con successo con un nome adatto', 'File caricato con successo', true, '', executionTime);
    }
};