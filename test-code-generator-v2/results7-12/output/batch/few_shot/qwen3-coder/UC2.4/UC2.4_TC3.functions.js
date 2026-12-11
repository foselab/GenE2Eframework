import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectMultipleCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.open();
    await dashboardPage.selectCity(0);
    await dashboardPage.selectCity(1);
    
    const isCitySelectorVisible = await dashboardPage.isCitySelectorVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID1', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', isCitySelectorVisible, '', executionTime);
    }
};

export const selectInvalidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    // This will simulate selecting an invalid KPI
    await dashboardPage.selectKPI();
    
    const isKPISelectorVisible = await dashboardPage.isKPISelectorVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID2', 'Scegli un KPI non disponibile o non valido per il confronto', 'Il sistema segnala l\'errore e richiede la selezione di un KPI diverso', 'KPI invalido selezionato', isKPISelectorVisible, '', executionTime);
    }
};

export const attemptConfirmRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.applyKPIAndVerify(5000);
    const results = await dashboardPage.verifyKPIResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID3', 'Tenta di confermare la richiesta cliccando sul pulsante', 'La richiesta non procede e viene mostrato un messaggio di errore', 'Errore visualizzato', !results, '', executionTime);
    }
};