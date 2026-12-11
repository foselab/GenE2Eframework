import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.open();
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_PRE', 'Precondizione UC2', 'Dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const selectMaxCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    for (let i = 0; i < 5; i++) {
        await dashboard.selectCity(i);
    }
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID1', 'Seleziona il massimo numero di comuni possibile dal menù a tendina', 'I comuni vengono selezionati senza errori', 'Comuni massimi selezionati', true, '', executionTime);
    }
};

export const chooseValidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.waitForKPISelectorVisible();
    await dashboard.selectKPI();
    await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'KPI selezionato', true, '', executionTime);
    }
};

export const confirmAndVerifyChart = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await expect(dashboard.chartContainer).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato correttamente', 'Grafico visualizzato', true, '', executionTime);
    }
};