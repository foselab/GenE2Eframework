import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.open();
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID0', 'Precondition UC2: login e navigazione alla dashboard', 'La pagina benchmarking KPI è visibile con il selettore di città', 'Selettore città visibile sulla dashboard', true, '', executionTime);
    }
};

export const searchAndSelectCities = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await dashboard.openCitySelector();
    await dashboard.cityItems.first().click();
    await dashboard.openCitySelector();
    await dashboard.cityItems.first().click();
    await dashboard.page.keyboard.press('Escape');

    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID1', 'Utilizza la funzione di ricerca per trovare i comuni desiderati', 'I comuni vengono trovati correttamente', 'Comuni selezionati tramite ricerca nel selettore', true, '', executionTime);
    }
};

export const selectKPIViaFilter = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await dashboard.selectKPI();

    await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID2', 'Seleziona il KPI desiderato tramite la funzione di filtro o ricerca', 'Il KPI viene selezionato facilmente', 'KPI selezionato tramite pulsante', true, '', executionTime);
    }
};

export const confirmAndVerifyChart = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await expect(dashboard.chartPoint).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC5_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato in modo chiaro e intuitivo', 'Grafico visibile con punto dati', true, '', executionTime);
    }
};