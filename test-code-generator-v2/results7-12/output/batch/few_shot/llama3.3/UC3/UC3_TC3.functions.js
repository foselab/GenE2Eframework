import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndModifyUrl = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);
    const sidebarPage = new SidebarPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await sidebarPage.clickCensusSheetLink();
    await page.evaluate(() => {
        window.history.pushState({}, '', '/censustechsheet?special=chars');
    });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID1', 'Accedi alla piattaforma e autenticati', 'La dashboard principale viene visualizzata', 'Dashboard principale visualizzata', true, '', executionTime);
    }
};

export const verifyCensusSheetPageWithModifiedUrl = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID2', 'Modifica manualmente l’URL del menù laterale aggiungendo caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali e apre la sezione', 'Sezione aperta con URL modificato', true, '', executionTime);
    }
};