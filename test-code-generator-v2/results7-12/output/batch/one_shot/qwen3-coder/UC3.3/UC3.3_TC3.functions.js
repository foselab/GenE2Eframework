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
        reporter.addStep('UC3.3_TC3_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectLargeFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadModal();
    // Seleziona un file di grandi dimensioni come esempio
    await censusSheetPageUpload.setInputFiles('test-data/large_file.xml');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC3_ID2', 'Seleziona un file di grandi dimensioni', 'Il sistema segnala un errore di dimensione massima superata', 'File di grandi dimensioni selezionato', true, '', executionTime);
    }
};

export const attemptUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadApplyButton();
    await censusSheetPageUpload.clickUploadApplyButton();

    // Verifica che venga mostrato un messaggio di errore
    const errorMessage = page.getByText('Dimensione file superiore al limite consentito');
    await expect(errorMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC3_ID3', 'Tenta di procedere all’upload del file', 'L’operazione viene bloccata e viene mostrato un messaggio di errore', 'Errore dimensione massima superata visualizzato', true, '', executionTime);
    }
};