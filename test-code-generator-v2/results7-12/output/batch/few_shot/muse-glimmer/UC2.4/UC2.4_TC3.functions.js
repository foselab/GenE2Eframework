import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID0', 'Precondizione UC2', 'Utente autenticato e dashboard aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const selectCities = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectCity(0);
    await dashboard.selectCity(1);
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID1', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'Comuni selezionati', true, '', executionTime);
    }
};

export const chooseInvalidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.selectKPI();
    await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID2', 'Scegli un KPI non disponibile o non valido per il confronto', 'Il sistema segnala l\'errore e richiede la selezione di un KPI diverso', 'KPI selezionato', true, '', executionTime);
    }
};

export const attemptConfirm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.applyKPIAndVerify(5000);
    await expect(dashboard.chartContainer).toBeHidden({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID3', 'Tenta di confermare la richiesta cliccando sul pulsante', 'La richiesta non procede e viene mostrato un messaggio di errore', 'Grafico non visualizzato', true, '', executionTime);
    }
};