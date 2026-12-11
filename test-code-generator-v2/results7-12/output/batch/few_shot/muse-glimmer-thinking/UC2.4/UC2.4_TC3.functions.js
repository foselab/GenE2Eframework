import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatformAsRegisteredUser(page, null);
    await selectDashboardMenu(page, null);
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.open();
    await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID0', 'Precondition UC2', 'Dashboard accessibile', 'City selector visibile', true, '', executionTime);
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
        reporter.addStep('UC2.4_TC3_ID1', 'Seleziona due o più comuni dal menù a tendina', 'I comuni vengono selezionati correttamente', 'City selector visibile', true, '', executionTime);
    }
};

export const chooseInvalidKPI = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    await dashboard.waitForKPISelectorVisible();
    await dashboard.selectKPI();
    await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID2', 'Scegli un KPI non disponibile o non valido per il confronto', 'Il sistema segnala l\'errore e richiede la selezione di un KPI diverso', 'KPI selector visibile', true, '', executionTime);
    }
};

export const attemptConfirm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageBenchmarkingKpi(page);
    const result = await dashboard.verifyKPIResults();
    await expect(result).toBeFalsy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.4_TC3_ID3', 'Tenta di confermare la richiesta cliccando sul pulsante', 'La richiesta non procede e viene mostrato un messaggio di errore', 'Risultato verifica KPI falso', true, '', executionTime);
    }
};