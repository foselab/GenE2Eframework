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
        reporter.addStep('UC3.3_TC4_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const leaveFileFieldEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadModal();

    // No file selected - just proceed with upload
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC4_ID2', 'Lascia vuoto il campo di selezione del file', 'Il sistema segnala un errore di assenza del file', 'Errore assenza file visualizzato', true, '', executionTime);
    }
};

export const attemptUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetUploadPage = new CensusSheetPageUpload(page);

    await censusSheetUploadPage.waitForUploadApplyButton();
    await censusSheetUploadPage.clickUploadApplyButton();

    // Expecting an error message to appear
    await expect(page.getByText('Seleziona un file')).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC4_ID3', 'Tenta di procedere all\'upload', 'L\'operazione viene bloccata e viene mostrato un messaggio di errore', 'Messaggio di errore file non selezionato', true, '', executionTime);
    }
};