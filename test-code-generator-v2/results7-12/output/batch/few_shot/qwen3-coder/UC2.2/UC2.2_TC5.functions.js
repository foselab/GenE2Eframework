import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectMaximumParameters = async function(page, reporter) {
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
        reporter.addStep('UC2.2_TC5_ID1', 'Seleziona il massimo numero di parametri disponibili', 'Tutti i parametri vengono accettati', `Comuni visibile: ${isComuniVisible}, Bottone applica visibile: ${isApplyButtonVisible}`, true, '', executionTime);
    }
};

export const confirmSearchWithMaximumParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
    
    const hasResults = await dashboardPage.hasResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati in base a tutti i parametri', `Risultati presenti: ${hasResults}`, true, '', executionTime);
    }
};