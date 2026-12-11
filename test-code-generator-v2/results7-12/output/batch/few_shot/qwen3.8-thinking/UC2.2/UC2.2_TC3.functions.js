import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigate = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID0', 'Accedi alla piattaforma e seleziona la dashboard', 'La dashboard è accessibile', 'Autenticazione e navigazione completate', true, '', executionTime);
    }
};

export const enterInvalidParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.open();
    await dashboard.selectComune(0);
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    await expect(dashboard.podSelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID1', 'Inserisci parametri di ricerca non validi', 'Il sistema rileva l\'errore e richiede la correzione', 'Comune selezionato ma parametri incompleti', true, '', executionTime);
    }
};

export const attemptSearchWithInvalidParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.applySearch();
    await dashboard.page.waitForLoadState('networkidle');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', 'Ricerca inviata con parametri non validi', true, '', executionTime);
    }
};

export const verifyErrorFeedback = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await expect(dashboard.resultsCluster).toHaveCount(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID3', 'Verifica il feedback di errore', 'Nessun risultato è stato restituito', 'Nessun risultato visualizzato sulla mappa', true, '', executionTime);
    }
};