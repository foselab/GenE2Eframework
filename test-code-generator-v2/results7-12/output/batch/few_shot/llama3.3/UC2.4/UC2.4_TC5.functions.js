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
        reporter.addStep('UC2.4_TC5_ID1', 'Accedi alla dashboard di benchmarking', 'La dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const searchAndSelectCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectCity(0);
    await dashboardPage.selectCity(1);
    await expect(dashboardPage.cityItems).toHaveCount(2, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID2', 'Utilizza la funzione di ricerca per trovare i comuni desiderati', 'I comuni vengono trovati correttamente', 'Comuni trovati', true, '', executionTime);
    }
};

export const selectKPIAndConfirm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectKPI();
    await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID3', 'Seleziona un KPI e conferma', 'Il grafico con il confronto desiderato viene visualizzato in modo chiaro e intuitivo', 'Grafico visualizzato', true, '', executionTime);
    }
};