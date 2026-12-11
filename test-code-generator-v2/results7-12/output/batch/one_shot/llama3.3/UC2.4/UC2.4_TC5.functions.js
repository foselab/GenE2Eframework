import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const searchCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.openCitySelector();
    await dashboardPage.selectCityByIndex(0);
    await expect(dashboardPage.cityItems).toHaveCount(1, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID1', 'Utilizza la funzione di ricerca per trovare i comuni desiderati', 'I comuni vengono trovati correttamente', 'Comuni trovati', true, '', executionTime);
    }
};

export const selectKPIWithSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.selectKPI();
    await expect(dashboardPage.kpiSelector).toBeEnabled({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID2', 'Seleziona il KPI desiderato tramite la funzione di filtro o ricerca', 'Il KPI viene selezionato facilmente', 'KPI selezionato', true, '', executionTime);
    }
};

export const confirmRequestWithSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageBenchmarkingKpi(page);
    await dashboardPage.applyKPIAndVerify();
    await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato in modo chiaro e intuitivo', 'Grafico visualizzato', true, '', executionTime);
    }
};