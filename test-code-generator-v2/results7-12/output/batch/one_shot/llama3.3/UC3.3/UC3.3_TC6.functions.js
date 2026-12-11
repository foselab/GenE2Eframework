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
        reporter.addStep('UC3.3_TC6_ID1', 'Apri la pagina delle schede censimento', 'La pagina è visualizzata', 'Pagina visualizzata', true, '', executionTime);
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
        reporter.addStep('UC3.3_TC6_ID2', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const uploadSheetWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.fileInput.setInputFiles('test-data/file_with_special_chars.xml');
    await expect(censusSheetPage.fileInput).toHaveValue('file_with_special_chars.xml', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC6_ID3', 'Seleziona il file con caratteri speciali nel nome', 'Il sistema gestisce correttamente i caratteri speciali', 'Caratteri speciali gestiti correttamente', true, '', executionTime);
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
        reporter.addStep('UC3.3_TC6_ID4', 'Procedi all\'upload del file', 'Il file viene caricato con successo', 'File caricato con successo', true, '', executionTime);
    }
};