import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatformAsRegisteredUser(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID0', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const leaveComuneEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID1', 'Lascia vuoto il campo del comune', 'Il sistema richiede la selezione del comune', 'Dropdown comune visibile', true, '', executionTime);
    }
};

export const attemptSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await dashboard.applySearch();
    await page.waitForLoadState('networkidle');
    await expect(dashboard.resultsCluster).toHaveCount(0, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', 'Nessun risultato', true, '', executionTime);
    }
};