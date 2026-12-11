import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const executePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID0', 'Precondition UC2: login e apertura dashboard', 'Dashboard accessibile', 'Precondition completata', true, '', executionTime);
    }
};

export const selectMaxCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await dashboard.open();

    await dashboard.openCitySelector();
    const cityCount = await dashboard.cityItems.count();
    await dashboard.page.keyboard.press('Escape');

    for (let i = 0; i < cityCount; i++) {
        await dashboard.selectCity(i);
    }

    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID1', 'Seleziona il massimo numero di comuni possibile dal menù a tendina', 'I comuni vengono selezionati senza errori', `${cityCount} comuni selezionati`, true, '', executionTime);
    }
};

export const selectValidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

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

    await expect(dashboard.chartContainer).toBeVisible({ timeout: 20000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato correttamente', 'Grafico visibile', true, '', executionTime);
    }
};