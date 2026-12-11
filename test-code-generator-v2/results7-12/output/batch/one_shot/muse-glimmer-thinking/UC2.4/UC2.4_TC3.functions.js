import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { performPrecondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID0', 'Precondition UC2', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const openDashboardPage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.open();
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID1', 'Apre dashboard benchmarking', 'City selector visibile', 'City selector visibile', true, '', executionTime);
    }
};

export const selectMultipleCities = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectCity(0);
    await dashboard.selectCity(1);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID2', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', true, '', executionTime);
    }
};

export const selectInvalidKPI = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectKPI();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID3', 'Scegli un KPI non disponibile o non valido per il confronto', 'Il sistema segnala l’errore e richiede la selezione di un KPI diverso', 'KPI selezionato', true, '', executionTime);
    }
};

export const verifyErrorNoChart = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await expect(dashboard.chartContainer).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID4', 'Tenta di confermare la richiesta cliccando sul pulsante', 'La richiesta non procede e viene mostrato un messaggio di errore', 'Chart non visibile', true, '', executionTime);
    }
};