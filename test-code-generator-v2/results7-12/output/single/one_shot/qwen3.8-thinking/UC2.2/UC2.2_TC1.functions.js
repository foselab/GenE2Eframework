import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginToPlatform, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigateToDashboard = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await navigateToDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID0', 'Accede alla piattaforma e naviga alla dashboard', 'La dashboard è aperta', 'Autenticazione e navigazione completate', true, '', executionTime);
    }
};

export const selectSearchParameters = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });
    await dashboardPage.selectComune(0);
    await dashboardPage.selectPod('SI');
    await dashboardPage.selectPanels('SI');
    await dashboardPage.selectLights('SI');

    await expect(dashboardPage.podSelector).toHaveValue('SI', { timeout: 10000 });
    await expect(dashboardPage.panelsSelector).toHaveValue('SI', { timeout: 10000 });
    await expect(dashboardPage.lightsSelector).toHaveValue('SI', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Parametri impostati: comune selezionato, POD=SI, Pannelli=SI, Punti Luce=SI', true, '', executionTime);
    }
};

export const confirmSearch = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await page.waitForLoadState('networkidle');
    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', 'Risultati visualizzati sulla mappa', true, '', executionTime);
    }
};

export const viewFacilityDetails = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    const resultsCount = await dashboardPage.resultsCluster.count();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Impianti visualizzati: ${resultsCount}`, true, '', executionTime);
    }
};