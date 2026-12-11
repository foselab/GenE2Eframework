import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const loginAndOpenDashboardPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.open();
    await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID1', 'Accedi alla piattaforma e apri la dashboard di benchmarking', 'La dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};

export const selectCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectCity(0);
    await dashboardPage.selectCity(1);
    await expect(dashboardPage.cityItems).toHaveCount(2, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID2', 'Seleziona due o più comuni', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', true, '', executionTime);
    }
};

export const selectKPIAndApply = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectKPI();
    await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });
    await dashboardPage.applyKPIAndVerify(5000);
    const isChartVisible = await dashboardPage.verifyKPIResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID3', 'Scegli un KPI e conferma la richiesta', 'Il grafico con il confronto desiderato viene visualizzato', isChartVisible ? 'Grafico visualizzato' : 'Grafico non visualizzato', isChartVisible, '', executionTime);
    }
};