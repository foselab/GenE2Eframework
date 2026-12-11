import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { insertCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const authenticateUser = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);

    const sidebarPage = new SidebarPage(page);
    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID1', 'Accedi alla piattaforma e autenticati correttamente', 'La dashboard principale viene visualizzata', 'Dashboard visibile, autenticazione completata', true, '', executionTime);
    }
};

export const openCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickCensusSheetLink();

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID2', 'Seleziona la voce del menù laterale relativa alle schede censimento', 'La sezione delle schede censimento si apre correttamente', 'Sezione schede censimento aperta, search input visibile', true, '', executionTime);
    }
};