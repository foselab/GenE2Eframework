import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const ensurePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatformAsRegisteredUser(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID0', 'Precondition UC2', 'Utente autenticato e dashboard aperta', 'Precondition UC2 eseguita', true, '', executionTime);
    }
};

export const selectComuneAndParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await dashboard.open();
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    await dashboard.selectComune(0);
    await dashboard.selectPod('SI');
    await dashboard.selectPanels('SI');
    await dashboard.selectLights('SI');
    await expect(dashboard.applyGeomapButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID1', 'Seleziona un comune e dei parametri di ricerca validi', 'I parametri vengono accettati', 'Parametri selezionati e pulsante Apply visibile', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await dashboard.applySearch();
    await page.waitForLoadState('networkidle');
    await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati', 'Mappa visibile dopo apply', true, '', executionTime);
    }
};

export const viewDetails = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await expect(dashboard.resultsCluster.first()).toBeVisible({ timeout: 10000 });
    const count = await dashboard.getResultsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC1_ID3', 'Visualizza i dettagli degli impianti di illuminazione', 'Le informazioni vengono visualizzate correttamente', `Risultati trovati: ${count}`, true, '', executionTime);
    }
};