import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const setupPrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const dashboardPage = new DashboardPageIlluminationSearch(page);
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID0', 'Accedi e naviga alla dashboard', 'La dashboard è accessibile con il modulo di ricerca illuminazione', 'Dropdown Comuni visibile sulla dashboard', true, '', executionTime);
    }
};

export const selectValidParameters = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune(0);
    await dashboardPage.selectPod('SI');
    await dashboardPage.selectPanels('SI');
    await dashboardPage.selectLights('SI');

    await expect(dashboardPage.podSelector).toHaveValue('SI', { timeout: 10000 });
    await expect(dashboardPage.panelsSelector).toHaveValue('SI', { timeout: 10000 });
    await expect(dashboardPage.lightsSelector).toHaveValue('SI', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Comune selezionato, POD=SI, Pannelli=SI, Punti Luce=SI', true, '', executionTime);
    }
};

export const confirmSearch = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await page.waitForLoadState('networkidle');

    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    const resultsCount = await dashboardPage.getResultsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', `Mappa aggiornata, risultati: ${resultsCount}`, true, '', executionTime);
    }
};

export const viewDetails = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
    const resultsCount = await dashboardPage.getResultsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Area mappa visibile con ${resultsCount} risultati`, true, '', executionTime);
    }
};