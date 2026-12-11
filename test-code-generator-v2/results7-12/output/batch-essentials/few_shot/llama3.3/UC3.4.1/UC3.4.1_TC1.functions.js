import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndOpenCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const sidebarPage = new SidebarPage(page);
    const censusSheetPage = new CensusSheetPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await sidebarPage.clickCensusSheetLink();
    await censusSheetPage.open();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede censimento visibile', true, '', executionTime);
    }
};

export const downloadCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDownload();
    await page.waitForEvent('download');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Seleziona l\'operazione di download della scheda censimento', 'Il browser avvia il download', 'Download avviato', true, '', executionTime);
    }
};

export const checkDownloadedFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const downloadedFiles = await page.context().waitForEvent('download');
    const downloadedFile = await downloadedFiles[0].path();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID3', 'Attiendi la fine del download', 'Il file viene scaricato correttamente', `File scaricato: ${downloadedFile}`, true, '', executionTime);
    }
};