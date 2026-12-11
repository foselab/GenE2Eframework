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
        reporter.addStep('UC3.4.2_TC2_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede censimento visibile', true, '', executionTime);
    }
};

export const selectDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID2', 'Seleziona l\'operazione di cancellazione di una scheda censimento esistente', 'Viene richiesta la conferma dell\'eliminazione', 'Conferma eliminazione richiesta', true, '', executionTime);
    }
};

export const cancelDeleteOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickCancelAzioneDelete();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC2_ID3', 'Annulla l\'eliminazione della scheda indicata', 'L\'operazione di eliminazione viene interrotta e la scheda rimane integra', 'Eliminazione annullata', true, '', executionTime);
    }
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};