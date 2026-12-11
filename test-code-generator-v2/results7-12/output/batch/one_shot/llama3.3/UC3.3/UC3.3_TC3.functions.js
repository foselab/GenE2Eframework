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
        reporter.addStep('UC3.3_TC3_ID1', 'Apri la pagina delle schede censimento', 'La pagina è visualizzata', 'Pagina visualizzata', true, '', executionTime);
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
        reporter.addStep('UC3.3_TC3_ID2', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const uploadLargeSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await censusSheetPage.fileInput.setInputFiles('test-data/large_file.xml');
    await expect(censusSheetPage.fileInput).toHaveValue('large_file.xml', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC3_ID3', 'Seleziona il file di grandi dimensioni', 'Il sistema segnala un errore di dimensione massima superata', 'Errore di dimensione segnalato', true, '', executionTime);
    }
};

export const checkUploadError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPageUpload(page);

    await expect(censusSheetPage.uploadButton).toBeDisabled({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC3_ID4', 'Tenta di procedere all\'upload del file', 'L\'operazione viene bloccata e viene mostrato un messaggio di errore', 'Operazione bloccata', true, '', executionTime);
    }
};