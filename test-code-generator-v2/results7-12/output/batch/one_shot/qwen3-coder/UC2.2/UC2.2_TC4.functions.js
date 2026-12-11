import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectMultipleCommunes = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    // Select multiple comuni (assuming first two are available)
    await dashboardPage.selectComune(0);
    await dashboardPage.selectComune(1);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID1', 'Seleziona più comuni', 'I comuni vengono aggiunti alla lista di ricerca', 'Comuni selezionati correttamente', true, '', executionTime);
    }
};

export const confirmSearchForMultipleCommunes = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati per tutti i comuni selezionati', 'Ricerca confermata e mappa aggiornata per comuni multipli', true, '', executionTime);
    }
};