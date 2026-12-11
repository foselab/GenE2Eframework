import { expect } from '@playwright/test';
// modified here
import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const authenticateUser = async function(page, reporter) {
    const startTime = new Date().getTime();
    // Since the precondition is UC1 which handles authentication,
    // we'll use the login page object model directly
    const loginPage = new LoginPage(page);
    
    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    // modified here

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID1', 'Accedi alla piattaforma e autenticati correttamente', 'La dashboard principale viene visualizzata', 'Utente autenticato e sulla dashboard', true, '', executionTime);
    }
};

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);
    const censusSheetPage = new CensusSheetPage(page);

    await sidebarPage.clickCensusSheetLink();
    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID2', 'Seleziona la voce del menù laterale relativa alle schede censimento', 'La sezione delle schede censimento si apre correttamente', 'Pagina schede censimento aperta', true, '', executionTime);
    }
};