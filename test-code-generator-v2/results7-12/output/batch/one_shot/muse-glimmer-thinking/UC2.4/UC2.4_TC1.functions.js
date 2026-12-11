import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { performPrecondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID0', 'Precondition UC2', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const openDashboardPage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.open();
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID1', "L'utente apre la pagina del magazzino", 'La pagina è visualizzata con il filtro di stato', 'City selector visibile', true, '', executionTime);
    }
};

export const selectMultipleCities = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectCity(0);
    await dashboard.selectCity(1);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID2', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', true, '', executionTime);
    }
};

export const selectValidKPI = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectKPI();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID3', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'KPI selezionato', true, '', executionTime);
    }
};

export const verifyChartDisplayed = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await expect(dashboard.chartContainer).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID4', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato', 'Chart container visibile', true, '', executionTime);
    }
};