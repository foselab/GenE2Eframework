import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.open();
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    await expect(dashboard.isApplyButtonVisible()).toBeTruthy();

    await dashboard.selectComune(0);
    await dashboard.selectPod('SI');
    await dashboard.selectPanels('SI');
    await dashboard.selectLights('SI');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Parametri selezionati', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.applySearch();
    await page.waitForLoadState('networkidle');
    await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });

    const hasResults = await dashboard.hasResults();
    const count = await dashboard.getResultsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', `Mappa aggiornata, risultati presenti: ${hasResults}, count: ${count}`, true, '', executionTime);
    }
};

export const viewDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await expect(dashboard.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    const hasResults = await dashboard.hasResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Dettagli visibili: ${hasResults}`, true, '', executionTime);
    }
};