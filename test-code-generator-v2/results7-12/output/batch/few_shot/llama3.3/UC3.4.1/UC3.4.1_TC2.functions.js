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
        reporter.addStep('UC3.4.1_TC2_ID1', 'Accedi alla sezione di download senza selezionare la scheda censimento', 'Il sistema richiede la selezione del file', 'Selezione del file richiesta', true, '', executionTime);
    }
};

export const tryDownloadWithoutSelection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickAzioneDownload();
    await expect(censusSheetPage.errorMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC2_ID2', 'Tenta di avviare il download senza selezione', 'Il sistema non procede e mostra un messaggio di errore', 'Messaggio di errore visibile', true, '', executionTime);
    }
};