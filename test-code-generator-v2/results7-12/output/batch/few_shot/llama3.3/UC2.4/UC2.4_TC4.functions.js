import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndOpenDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.open();
    await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID1', 'Accedi alla dashboard di benchmarking', 'La dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const selectMaxCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    for (let i = 0; i < 10; i++) {
        await dashboardPage.selectCity(i);
    }
    await expect(dashboardPage.cityItems).toHaveCount(10, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID2', 'Seleziona il massimo numero di comuni possibile', 'I comuni vengono selezionati senza errori', 'Comuni selezionati', true, '', executionTime);
    }
};

export const selectKPIAndConfirm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectKPI();
    await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID3', 'Seleziona un KPI e conferma', 'Il grafico con il confronto desiderato viene visualizzato correttamente', 'Grafico visualizzato', true, '', executionTime);
    }
};