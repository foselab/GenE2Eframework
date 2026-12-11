import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectMultipleCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.open();
    await dashboardPage.selectCity(0);
    await dashboardPage.selectCity(1);
    
    // Verify cities are selected
    const isCitySelectorVisible = await dashboardPage.isCitySelectorVisible();
    expect(isCitySelectorVisible).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID1', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', true, '', executionTime);
    }
};

export const selectValidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectKPI();
    
    // Verify KPI is selected
    const isKPISelectorVisible = await dashboardPage.isKPISelectorVisible();
    expect(isKPISelectorVisible).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'KPI selezionato', true, '', executionTime);
    }
};

export const confirmRequestAndVerifyChart = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    // Apply KPI and verify results
    const results = await dashboardPage.applyKPIAndVerify(3000);
    
    expect(results).toBe(true);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato', 'Grafico visualizzato', true, '', executionTime);
    }
};