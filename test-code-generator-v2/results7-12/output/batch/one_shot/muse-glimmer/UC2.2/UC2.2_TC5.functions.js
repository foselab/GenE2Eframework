import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, verifyHomePageVisible, openDashboardFromMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await verifyHomePageVisible(page, null);
    await openDashboardFromMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_PRE', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Precondizione soddisfatta', true, '', executionTime);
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
    await expect(dashboard.applyGeomapButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID1', 'Seleziona il massimo numero di parametri disponibili', 'Tutti i parametri vengono accettati', 'Parametri massimi selezionati', true, '', executionTime);
    }
};

export const confirmSearchMax = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await dashboard.applySearch();
    await page.waitForLoadState('networkidle');
    await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
    const has = await dashboard.hasResults();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC5_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti di illuminazione trovati in base a tutti i parametri', `Risultati presenti: ${has}`, true, '', executionTime);
    }
};