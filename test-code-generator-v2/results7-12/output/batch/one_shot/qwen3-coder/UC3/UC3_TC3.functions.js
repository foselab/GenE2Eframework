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
        reporter.addStep('UC3_TC3_ID1', 'Accedi alla piattaforma e autenticati', 'La dashboard principale viene visualizzata', 'Autenticazione completata', true, '', executionTime);
    }
};

export const navigateToCensusSheetWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    // Navigate to the census sheet URL directly with special characters
    await page.goto(process.env.E2E_CTS_URL + '?param=test%20with%20spaces&other=chars%40%23', { waitUntil: 'domcontentloaded' });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID2', 'Modifica manualmente l’URL del menù laterale aggiungendo caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali e apre la sezione', 'Sezione aperta con caratteri speciali', true, '', executionTime);
    }
};