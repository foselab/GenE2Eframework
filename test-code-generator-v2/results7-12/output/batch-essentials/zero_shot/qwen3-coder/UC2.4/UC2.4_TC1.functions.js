import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectMultipleCitiesAndKPI = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona due o più comuni dal menù a tendina');
  }
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);
  
  if (reporter) {
    reporter.addStep('Scegli un KPI valido per il confronto');
  }
  await dashboardPage.selectKPI();
  
  if (reporter) {
    reporter.addStep('Conferma la richiesta cliccando sul pulsante');
  }
  const results = await dashboardPage.applyKPIAndVerify(10000);
  
  return results;
};