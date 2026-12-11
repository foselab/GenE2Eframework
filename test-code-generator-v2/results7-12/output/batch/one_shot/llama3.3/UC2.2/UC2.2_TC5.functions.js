import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectMaxParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageIlluminationSearch(page);
    await dashboardPage.open();
    await dashboardPage.selectComune();
    await dashboardPage.selectPod();
    await dashboardPage.selectPanels();
    await dashboardPage.selectLights();
    await expect(dashboardPage.podSelector).toHaveValue('SI', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID1', 'Seleziona il massimo numero di parametri disponibili', 'Tutti i parametri vengono accettati', 'Parametri accettati', true, '', executionTime);
    }
};

export const searchWithMaxParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);
    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati in base a tutti i parametri', 'Risultati trovati', true, '', executionTime);
    }
};