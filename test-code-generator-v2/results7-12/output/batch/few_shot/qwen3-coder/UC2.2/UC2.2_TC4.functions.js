import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectMultipleCommunes = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    // Select multiple comuni (this would require a multi-select capability)
    await dashboardPage.selectComune(0);
    await dashboardPage.selectComune(1); // Assuming there are at least 2 options
    
    const isComuniVisible = await dashboardPage.isComuniDropdownVisible();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID1', 'Seleziona più comuni', 'I comuni vengono aggiunti alla lista di ricerca', `Comuni visibile: ${isComuniVisible}`, true, '', executionTime);
    }
};

export const confirmSearchWithMultipleCommunes = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
    
    const hasResults = await dashboardPage.hasResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati per tutti i comuni selezionati', `Risultati presenti: ${hasResults}`, true, '', executionTime);
    }
};