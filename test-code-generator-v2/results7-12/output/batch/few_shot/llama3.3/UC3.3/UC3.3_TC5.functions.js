import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginAndOpenCensusSheet } from '../UC3/UC3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openCensusSheetPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenCensusSheet(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID1', 'Accedi alla piattaforma e apri la pagina delle schede censimento', 'La pagina delle schede censimento si apre', 'Pagina schede censimento aperta', true, '', executionTime);
    }
};

export const clickUploadButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadSchedaModalButton();
    await censusSheetPageUpload.clickUploadSchedaModalButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID2', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const uploadSheetWithLongName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.fileInput.setInputFiles('test-data/very_long_file_name.xml');
    await censusSheetPageUpload.waitForUploadApplyButton();
    await censusSheetPageUpload.clickUploadApplyButton();
    await censusSheetPageUpload.waitForUploadSuccess();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID3', 'Seleziona un file con nome troppo lungo e procedi all\'upload', 'Il sistema tronca il nome del file o segnala un errore', 'File caricato con successo', true, '', executionTime);
    }
};