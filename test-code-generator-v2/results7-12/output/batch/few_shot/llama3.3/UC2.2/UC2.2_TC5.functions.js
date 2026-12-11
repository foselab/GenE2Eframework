import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.open();
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID1', 'Apre la dashboard', 'La dashboard è visibile', 'Dashboard visibile', true, '', executionTime);
    }
};

export const selectAllParamsAndSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune();
    await dashboardPage.selectPod();
    await dashboardPage.selectPanels();
    await dashboardPage.selectLights();
    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID2', 'Seleziona tutti i parametri e conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', 'Mappa aggiornata', true, '', executionTime);
    }
};

export const checkResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    const resultsCount = await dashboardPage.getResultsCount();
    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Risultati: ${resultsCount}`, true, '', executionTime);
    }
};