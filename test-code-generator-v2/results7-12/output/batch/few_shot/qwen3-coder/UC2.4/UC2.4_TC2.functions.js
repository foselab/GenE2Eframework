import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectSingleCity = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.open();
    await dashboardPage.selectCity(0);
    
    const isCitySelectorVisible = await dashboardPage.isCitySelectorVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC2_ID1', 'Seleziona un solo comune dal menù a tendina', 'Il sistema segnala l\'errore', 'Comune selezionato', isCitySelectorVisible, '', executionTime);
    }
};

export const selectValidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.selectKPI();
    
    const isKPISelectorVisible = await dashboardPage.isKPISelectorVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC2_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI non viene considerato senza la selezione di almeno due comuni', 'KPI selezionato', isKPISelectorVisible, '', executionTime);
    }
};

export const attemptConfirmRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);

    await dashboardPage.applyKPIAndVerify(5000);
    const results = await dashboardPage.verifyKPIResults();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC2_ID3', 'Tenta di confermare la richiesta cliccando sul pulsante', 'La richiesta non procede e viene mostrato un messaggio di errore', 'Errore visualizzato', !results, '', executionTime);
    }
};