import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndAccessCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });

    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickCensusSheetLink();
    await expect(page).toHaveURL(process.env.E2E_CTS_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione aperta', true, '', executionTime);
    }
};

export const verifyCensusSheetElements = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID2', 'Verifica la presenza di tutti gli elementi previsti', 'Tutti gli elementi sono presenti e funzionano come previsto', 'Elementi presenti', true, '', executionTime);
    }
};