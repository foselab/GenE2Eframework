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
        reporter.addStep('UC3.3_TC3_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const selectLargeFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadModal();
    // Using a dummy large file path for oversized file
    await censusSheetUploadPage.setInputFiles('test-data/large_file.xml');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC3_ID2', 'Seleziona un file di grandi dimensioni', 'Il sistema segnala un errore di dimensione massima superata', 'Errore dimensione massima superata visualizzato', true, '', executionTime);
    }
};

export const attemptUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadApplyButton();
    await censusSheetUploadPage.clickUploadApplyButton();

    // Expecting an error message to appear
    await expect(page.getByText('Dimensione file superiore alla massima consentita')).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC3_ID3', 'Tenta di procedere all\'upload del file', 'L\'operazione viene bloccata e viene mostrato un messaggio di errore', 'Messaggio di errore dimensione massima superata', true, '', executionTime);
    }
};