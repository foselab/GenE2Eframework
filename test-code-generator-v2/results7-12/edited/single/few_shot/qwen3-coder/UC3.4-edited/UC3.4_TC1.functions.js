import { expect } from '@playwright/test';
// modified here
import { LoginPage } from '../../models/page_object_models/login_page.js';
// modified here
import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    // Since the precondition is UC3 which handles authentication,
    // we'll use the login page object model directly
    const loginPage = new LoginPage(page);
    
    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    // modified here

    const sidebarPage = new SidebarPage(page);
    const censusSheetPage = new CensusSheetPage(page);

    await sidebarPage.clickCensusSheetLink();
    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Pagina schede censimento aperta', true, '', executionTime);
    }
};

export const clickActionsButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    // Check that the dropdown menu is visible after clicking
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC1_ID2', 'Clicca sul tasto azioni di una scheda censimento', 'Viene visualizzata la palette di operazioni disponibili', 'Palette operazioni visibile', true, '', executionTime);
    }
};