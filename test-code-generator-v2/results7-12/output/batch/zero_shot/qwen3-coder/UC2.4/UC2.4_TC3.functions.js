import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectInvalidKPI = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona due o più comuni dal menù a tendina');
  }
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);
  
  if (reporter) {
    reporter.addStep('Scegli un KPI non disponibile o non valido per il confronto');
  }
  // This will simulate selecting an invalid KPI
  // We'll try to select a KPI that doesn't exist or is not valid
  await dashboardPage.selectKPI();
  
  if (reporter) {
    reporter.addStep('Tenta di confermare la richiesta cliccando sul pulsante');
  }
  const results = await dashboardPage.applyKPIAndVerify(10000);
  
  return results;
};