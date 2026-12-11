import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndOpenDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Accedi alla piattaforma come utente registrato e apri la dashboard', 'La dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const selectComuneAndSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune();
    await dashboardPage.selectPod();
    await dashboardPage.selectPanels();
    await dashboardPage.selectLights();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Parametri accettati', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', 'Mappa aggiornata', true, '', executionTime);
    }
};

export const visualizeImpiantiDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    const resultsCount = await dashboardPage.getResultsCount();
    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID4', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Risultati visualizzati: ${resultsCount}`, true, '', executionTime);
    }
};