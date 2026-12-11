import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID1', 'Accedi alla piattaforma e autenticati correttamente', 'La dashboard principale viene visualizzata', 'Dashboard visualizzata', true, '', executionTime);
    }
};

export const openCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await sidebar.clickCensusSheetLink();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID2', 'Seleziona la voce del menù laterale relativa alle schede censimento', 'La sezione delle schede censimento si apre correttamente', 'Sezione schede censimento aperta', true, '', executionTime);
    }
};