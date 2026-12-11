import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { performPrecondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID0', 'Precondition UC2', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const openDashboardPage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.open();
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID1', 'Apre dashboard benchmarking', 'City selector visibile', 'City selector visibile', true, '', executionTime);
    }
};

export const selectMaxCities = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectCity(0);
    await dashboard.selectCity(1);
    await dashboard.selectCity(2);
    await dashboard.selectCity(3);
    await dashboard.selectCity(4);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID2', 'Seleziona il massimo numero di comuni possibile dal menù a tendina', 'I comuni vengono selezionati senza errori', '5 comuni selezionati', true, '', executionTime);
    }
};

export const selectValidKPI = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectKPI();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID3', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'KPI selezionato', true, '', executionTime);
    }
};

export const verifyChartDisplayed = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await expect(dashboard.chartContainer).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID4', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato correttamente', 'Chart container visibile', true, '', executionTime);
    }
};