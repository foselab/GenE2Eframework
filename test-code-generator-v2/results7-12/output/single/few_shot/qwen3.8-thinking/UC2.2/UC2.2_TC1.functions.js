import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const searchPage = new DashboardPageIlluminationSearch(page);

    await searchPage.open();
    await searchPage.selectComune(0);
    await searchPage.selectPod('SI');
    await searchPage.selectPanels('SI');
    await searchPage.selectLights('SI');

    await expect(searchPage.applyGeomapButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Parametri selezionati: comune (index 0), POD=SI, Pannelli=SI, Punti Luce=SI', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const searchPage = new DashboardPageIlluminationSearch(page);

    await searchPage.applySearch();
    await page.waitForLoadState('networkidle', { timeout: 20000 });

    await expect(searchPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', 'Risultati visualizzati sulla mappa', true, '', executionTime);
    }
};

export const viewFacilityDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const searchPage = new DashboardPageIlluminationSearch(page);

    await expect(searchPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    const resultsCount = await searchPage.getResultsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Impianti visualizzati: ${resultsCount}`, true, '', executionTime);
    }
};