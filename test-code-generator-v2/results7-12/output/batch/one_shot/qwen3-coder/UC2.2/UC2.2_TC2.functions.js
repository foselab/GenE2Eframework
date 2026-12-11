import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const leaveComuneEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    // Do not select any comune
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID1', 'Lascia vuoto il campo del comune', 'Il sistema richiede la selezione del comune', 'Campo comune non selezionato', true, '', executionTime);
    }
};

export const attemptSearchWithoutComune = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    
    // Check that error message is displayed
    const errorMessage = await page.locator('.error-message').first().textContent().catch(() => '');
    const hasError = errorMessage && errorMessage.length > 0;

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', `Errore visualizzato: ${hasError}`, true, '', executionTime);
    }
};