import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndOpenCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const sidebarPage = new SidebarPage(page);
    const censusSheetPage = new CensusSheetPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await sidebarPage.clickCensusSheetLink();
    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede censimento visibile', true, '', executionTime);
    }
};

export const selectDetailOperation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID2', 'Seleziona l\'operazione di dettaglio su una scheda esistente', 'La pagina di dettaglio si apre correttamente', 'Pagina dettaglio aperta', true, '', executionTime);
    }
};

export const verifyDetailData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID3', 'Verifica la presenza dei dati generali dell\'area e della gerarchia dei POD e Aree Omogenee', 'Tutti i dati richiesti sono visualizzati correttamente', 'Dati dettaglio visualizzati', true, '', executionTime);
    }
};

export const navigatePodAndHomogeneousAreaHierarchy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickFirstPod();
    await expect(censusSheetPage.detailPodTree.locator('.jstree-node').first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC1_ID4', 'Prova a navigare nella gerarchia dei POD e Aree Omogenee', 'La navigazione avviene senza errori', 'Navigazione POD e aree omogenee', true, '', executionTime);
    }
};