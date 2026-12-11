import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { performPrecondition } from '../UC2/UC2_TC1.functions.js';

export const performPreconditionUC2 = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    const dashboard = new DashboardPageIlluminationSearch(page);
    await dashboard.open();
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID0', 'Precondition UC2', 'Dashboard aperto con utente autenticato', 'Dashboard visibile', true, '', executionTime);
    }
};

export const leaveComuneEmpty = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID1', 'Lascia vuoto il campo del comune', 'Il sistema richiede la selezione del comune', 'Dropdown comune visibile', true, '', executionTime);
    }
};

export const attemptConfirmSearch = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);
    await dashboard.applySearch();
    await expect(dashboard.mapText).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC2_ID2', 'Tenta di confermare la ricerca', 'La ricerca non procede e viene mostrato un messaggio di errore', 'Mappa non aggiornata', true, '', executionTime);
    }
};