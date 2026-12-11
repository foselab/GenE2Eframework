import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndOpenCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, reporter);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID0', 'Accedi alla piattaforma, autenticati e apri la sezione delle schede censimento', 'La sezione delle schede censimento si apre correttamente', 'Sezione schede censimento aperta', true, '', executionTime);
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
        reporter.addStep('UC3.3_TC1_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
    }
};

export const uploadValidSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await censusSheetPageUpload.uploadValidSheet();
    await censusSheetPageUpload.waitForUploadApplyButton();
    await censusSheetPageUpload.clickUploadApplyButton();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID2', 'Seleziona il file XML valido e procedi all\'upload', 'Il sistema accetta il file e i parametri e la barra di caricamento appare', 'File caricato con successo', true, '', executionTime);
    }
};

export const checkUploadSuccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPageUpload = new CensusSheetPageUpload(page);

    await expect(censusSheetPageUpload.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC1_ID3', 'Verifica che il file sia stato caricato con successo', 'La barra di caricamento scompare e il file è stato caricato con successo', 'File caricato con successo', true, '', executionTime);
    }
};