import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune(0);
    await dashboardPage.selectPod('SI');
    await dashboardPage.selectPanels('SI');
    await dashboardPage.selectLights('SI');
    
    const isComuniVisible = await dashboardPage.isComuniDropdownVisible();
    const isApplyButtonVisible = await dashboardPage.isApplyButtonVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', `Comuni visibile: ${isComuniVisible}, Bottone applica visibile: ${isApplyButtonVisible}`, true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
    
    const hasResults = await dashboardPage.hasResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', `Risultati presenti: ${hasResults}`, true, '', executionTime);
    }
};

export const viewSearchDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    const count = await dashboardPage.getResultsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Numero risultati: ${count}`, true, '', executionTime);
    }
};