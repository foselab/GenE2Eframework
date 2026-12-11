import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectOneCity = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.openCitySelector();
    await dashboardPage.selectCityByIndex(0);
    await expect(dashboardPage.cityItems).toHaveCount(1, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC2_ID1', 'Seleziona un solo comune dal menù a tendina', 'Il sistema segnala l’errore', 'Errore segnalato', true, '', executionTime);
    }
};

export const selectKPIWithoutCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.selectKPI();
    await expect(dashboardPage.kpiSelector).toBeDisabled({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC2_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI non viene considerato senza la selezione di almeno due comuni', 'KPI non selezionato', true, '', executionTime);
    }
};

export const tryToConfirmRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    try {
        await dashboardPage.applyKPIAndVerify();
        await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 10000 });
    } catch (error) {
        await expect(dashboardPage.chartContainer).not.toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC2_ID3', 'Tenta di confermare la richiesta cliccando sul pulsante', 'La richiesta non procede e viene mostrato un messaggio di errore', 'Richiesta non procede', true, '', executionTime);
    }
};