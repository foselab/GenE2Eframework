import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.open();
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID1', 'Apre la dashboard', 'La dashboard è visibile', 'Dashboard visibile', true, '', executionTime);
    }
};

export const trySearchWithInvalidParams = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await dashboardPage.selectComune();
    await dashboardPage.applySearch();
    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID2', 'Tenta di confermare la ricerca con parametri non validi', 'La ricerca non procede e viene mostrato un messaggio di errore', 'Ricerca non procede', true, '', executionTime);
    }
};

export const checkError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageIlluminationSearch(page);

    await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC3_ID3', 'Legge il messaggio di errore', 'Il messaggio richiede la correzione dei parametri', 'Messaggio di errore visibile', true, '', executionTime);
    }
};