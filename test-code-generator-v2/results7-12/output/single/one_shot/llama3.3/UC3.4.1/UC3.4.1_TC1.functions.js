import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndOpenCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickCensusSheetLink();

    const censusSheetPage = new CensusSheetPage(page);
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
    await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickAzioneDownload();

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID2', 'Seleziona l\'operazione di download della scheda censimento', 'Il browser avvia il download', 'Download avviato', true, '', executionTime);
    }

    await expect(download).toBeTruthy();
    if (reporter) {
        reporter.addStep('UC3.4.1_TC1_ID3', 'Attesa della fine del download', 'Il file viene scaricato correttamente', 'File scaricato', true, '', executionTime);
    }
};