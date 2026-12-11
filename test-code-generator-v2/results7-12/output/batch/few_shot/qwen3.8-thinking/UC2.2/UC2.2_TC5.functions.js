import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigate = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID0', 'Accedi alla piattaforma e seleziona la dashboard', 'La dashboard è accessibile', 'Autenticazione e navigazione completate', true, '', executionTime);
    }
};

export const selectMaxParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.open();
    await dashboard.selectComune(0);
    await dashboard.selectPod('SI');
    await dashboard.selectPanels('SI');
    await dashboard.selectLights('SI');
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    await expect(dashboard.podSelector).toBeVisible({ timeout: 10000 });
    await expect(dashboard.panelsSelector).toBeVisible({ timeout: 10000 });
    await expect(dashboard.lightsSelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID1', 'Seleziona il massimo numero di parametri disponibili', 'Tutti i parametri vengono accettati', 'Comune, POD, Pannelli Elettrici e Punti Luce selezionati', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.applySearch();
    await dashboard.page.waitForLoadState('networkidle');
    await expect(dashboard.resultsCluster.first()).toBeVisible({ timeout: 20000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti in base a tutti i parametri', 'Risultati visibili sulla mappa', true, '', executionTime);
    }
};

export const verifyMaxParamResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    const count = await dashboard.getResultsCount();
    await expect(dashboard.resultsCluster).toHaveCount(count, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID3', 'Verifica i risultati con tutti i parametri', 'Il sistema gestisce correttamente tutti i parametri', `Impianti visualizzati: ${count}`, true, '', executionTime);
    }
};