import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndOpenCensusSheetPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const sidebarPage = new SidebarPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await sidebarPage.clickCensusSheetLink();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione aperta', true, '', executionTime);
    }
};

export const verifyAllElementsArePresent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailAreaNameInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.fileInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.okButton).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.freezeOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID2', 'Verifica la presenza di tutti gli elementi previsti', 'Tutti gli elementi sono presenti e funzionano come previsto', 'Tutti gli elementi presenti', true, '', executionTime);
    }
};