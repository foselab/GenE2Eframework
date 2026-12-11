import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatformAsRegisteredUser(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID0', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Login e dashboard selezionati', true, '', executionTime);
    }
};

export const selectCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.open();
    await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });
    await dashboardPage.selectCity(0);
    await dashboardPage.selectCity(1);
    await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID1', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'City selector visibile dopo selezione', true, '', executionTime);
    }
};

export const chooseKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.waitForKPISelectorVisible();
    await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });
    await dashboardPage.selectKPI();
    await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'KPI selector visibile dopo click', true, '', executionTime);
    }
};

export const confirmAndVerifyChart = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.applyKPIAndVerify(5000);
    await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato', 'Chart container visibile', true, '', executionTime);
    }
};