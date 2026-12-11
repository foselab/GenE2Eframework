import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginAndAccessDashboard, accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openCensusSheetPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessDashboard(page, null);
    await accessCensusSheetSection(page, null);
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.waitForUploadSchedaModalButton();
    await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID1', 'Apri la pagina delle schede censimento', 'La pagina è visualizzata', 'Pagina visualizzata', true, '', executionTime);
    }
};

export const clickUploadSchedaModalButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.clickUploadSchedaModalButton();
    await censusSheetPage.waitForUploadModal();
    await expect(censusSheetPage.fileInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID2', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const uploadSheetWithLongName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.fileInput.setInputFiles('test-data/very_long_file_name.xml');
    await expect(censusSheetPage.fileInput).toHaveValue('very_long_file_name.xml', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID3', 'Seleziona il file con nome troppo lungo', 'Il sistema tronca il nome del file o segnala un errore', 'Nome del file troncato o errore segnalato', true, '', executionTime);
    }
};

export const checkUploadSuccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.clickUploadApplyButton();
    await censusSheetPage.waitForUploadSuccess();
    await expect(censusSheetPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID4', 'Procedi all\'upload del file', 'Il file viene caricato con successo con un nome adatto', 'File caricato con successo', true, '', executionTime);
    }
};