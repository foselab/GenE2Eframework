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
        reporter.addStep('UC2.2_TC2_ID0', 'Accedi e naviga alla dashboard', 'La dashboard è accessibile con il modulo di ricerca illuminazione', 'Dropdown Comuni visibile sulla dashboard', true, '', executionTime);
    }
};

export const leaveComuneEmpty = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.applyGeomapButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID1', 'Lascia vuoto il campo del comune', 'Il sistema richiede la selezione del comune', 'Campo comune non selezionato, pulsante Apply visibile', true, '', executionTime);
    }
};

export const attemptSearchWithoutComune = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.applySearch();
    await page.waitForLoadState('networkidle');

    await expect(dashboardPage.resultsCluster).toHaveCount(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', 'Nessun risultato visualizzato, ricerca non eseguita', true, '', executionTime);
    }
};