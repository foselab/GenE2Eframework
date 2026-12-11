import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectMultipleCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.open();
    await dashboardPage.selectCity(0);
    await dashboardPage.selectCity(1);
    
    const isCitySelectorVisible = await dashboardPage.isCitySelectorVisible();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID1', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', isCitySelectorVisible, '', executionTime);
    }
};

export const selectValidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectKPI();
    
    const isKPISelectorVisible = await dashboardPage.isKPISelectorVisible();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'KPI selezionato', isKPISelectorVisible, '', executionTime);
    }
};

export const confirmRequestAndVerifyChart = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    const results = await dashboardPage.applyKPIAndVerify(3000);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC1_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato', 'Grafico visualizzato', results, '', executionTime);
    }
};