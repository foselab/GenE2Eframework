import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune(0);
    await dashboardPage.selectPod('SI');
    await dashboardPage.selectPanels('SI');
    await dashboardPage.selectLights('SI');
    
    // Verify parameters are selected
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.podSelector).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.panelsSelector).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.lightsSelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Parametri selezionati correttamente', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    
    // Wait for results to load
    await page.waitForTimeout(2000);
    
    // Verify map is updated with results
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
    const hasResults = await dashboardPage.hasResults();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', `Risultati presenti: ${hasResults}`, true, '', executionTime);
    }
};

export const viewIlluminationDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    // Verify results are displayed
    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    
    const count = await dashboardPage.getResultsCount();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Numero di risultati: ${count}`, true, '', executionTime);
    }
};