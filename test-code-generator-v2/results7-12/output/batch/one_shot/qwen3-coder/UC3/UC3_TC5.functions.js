import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione aperta', true, '', executionTime);
    }
};

export const performUsabilityTests = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Test sorting functionality
    await censusSheetPage.clickSchedaColumn();
    await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
    
    await censusSheetPage.clickProprietarioColumn();
    await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
    
    await censusSheetPage.clickComuneColumn();
    await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC5_ID2', 'Esegui le principali azioni previste nella sezione (es. filtrare, ordinare)', 'Le operazioni sono intuitive e semplici da eseguire', 'Operazioni di usabilità completate', true, '', executionTime);
    }
};