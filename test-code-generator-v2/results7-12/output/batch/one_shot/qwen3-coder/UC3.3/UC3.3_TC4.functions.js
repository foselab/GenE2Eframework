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
        reporter.addStep('UC3.3_TC4_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const leaveFileFieldEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadModal();

    // Lascia il campo del file vuoto
    // Non facciamo nulla qui, poiché non selezioniamo alcun file

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC4_ID2', 'Lascia vuoto il campo di selezione del file', 'Il sistema segnala un errore di assenza del file', 'Campo file lasciato vuoto', true, '', executionTime);
    }
};

export const attemptUpload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.waitForUploadApplyButton();
    await censusSheetPageUpload.clickUploadApplyButton();

    // Verifica che venga mostrato un messaggio di errore
    const errorMessage = page.getByText('Seleziona un file da caricare');
    await expect(errorMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC4_ID3', 'Tenta di procedere all’upload', 'L’operazione viene bloccata e viene mostrato un messaggio di errore', 'Errore file non selezionato visualizzato', true, '', executionTime);
    }
};