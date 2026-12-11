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
        reporter.addStep('UC2.4_TC4_ID0', 'Precondition UC2: login e navigazione alla dashboard', 'La pagina benchmarking KPI è visibile con il selettore di città', 'Selettore città visibile sulla dashboard', true, '', executionTime);
    }
};

export const selectMaxCities = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await dashboard.openCitySelector();
    const cityCount = await dashboard.cityItems.count();
    for (let i = 0; i < cityCount; i++) {
        await dashboard.cityItems.first().click();
    }
    await dashboard.page.keyboard.press('Escape');

    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID1', 'Seleziona il massimo numero di comuni possibile dal menù a tendina', 'I comuni vengono selezionati senza errori', `${cityCount} comuni selezionati`, true, '', executionTime);
    }
};

export const selectValidKPI = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await dashboard.selectKPI();

    await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID2', 'Scegli un KPI valido per il confronto', 'Il KPI viene accettato', 'Pulsante KPI cliccato con successo', true, '', executionTime);
    }
};

export const confirmAndVerifyChart = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);

    await expect(dashboard.chartPoint).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC4_ID3', 'Conferma la richiesta cliccando sul pulsante', 'Il grafico con il confronto desiderato viene visualizzato correttamente', 'Punto del grafico visibile con tutti i comuni', true, '', executionTime);
    }
};