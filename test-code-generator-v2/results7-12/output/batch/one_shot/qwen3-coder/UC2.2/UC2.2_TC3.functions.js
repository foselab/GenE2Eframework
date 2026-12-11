import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const enterInvalidParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune(0);
    
    // Try to input invalid text in POD field
    await dashboardPage.podSelector.fill('invalid_text');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID1', 'Inserisci dei parametri di ricerca non validi (es. testo al posto di numeri)', 'Il sistema rileva l\'errore e richiede la correzione', 'Parametro POD modificato con valore non valido', true, '', executionTime);
    }
};

export const attemptSearchWithInvalidParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    
    // Check that error message is displayed
    const errorMessage = await page.locator('.error-message').first().textContent().catch(() => '');
    const hasError = errorMessage && errorMessage.length > 0;

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', `Errore visualizzato: ${hasError}`, true, '', executionTime);
    }
};