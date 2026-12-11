import { DashboardPageBenchmarkingKpi } from '../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectMultipleCities = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona due o più comuni dal menù a tendina');
  }
  
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);
  
  if (reporter) {
    reporter.addStep('I comuni vengono selezionati correttamente');
  }
};

export const selectValidKPI = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Scegli un KPI valido per il confronto');
  }
  
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.selectKPI();
  
  if (reporter) {
    reporter.addStep('Il KPI viene accettato');
  }
};

export const confirmRequest = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Conferma la richiesta cliccando sul pulsante');
  }
  
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.waitForResults(3000);
  const resultsVisible = await dashboardPage.applyKPIAndVerify(3000);
  
  if (reporter) {
    reporter.addStep('Il grafico con il confronto desiderato viene visualizzato');
  }
  
  return resultsVisible;
};