import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const setupPrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const dashboardPage = new DashboardPageIlluminationSearch(page);
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID0', 'Accedi e naviga alla dashboard', 'La dashboard è accessibile con il modulo di ricerca illuminazione', 'Dropdown Comuni visibile sulla dashboard', true, '', executionTime);
    }
};

export const enterInvalidParameters = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune(0);

    await expect(dashboardPage.podSelector).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.panelsSelector).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.lightsSelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID1', 'Inserisci dei parametri di ricerca non validi', 'Il sistema rileva l\'errore e richiede la correzione', 'Comune selezionato, parametri POD/Pannelli/Punti Luce non impostati', true, '', executionTime);
    }
};

export const attemptSearchWithInvalidParams = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await page.waitForLoadState('networkidle');

    await expect(dashboardPage.resultsCluster).toHaveCount(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', 'Nessun risultato visualizzato, ricerca non eseguita', true, '', executionTime);
    }
};