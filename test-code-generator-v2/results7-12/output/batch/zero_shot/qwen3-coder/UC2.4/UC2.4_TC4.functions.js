import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectMaxCitiesAndValidKPI = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona il massimo numero di comuni possibile dal menù a tendina');
  }
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  
  // Select maximum number of cities
  // Assuming we can select up to 5 cities for this test
  for (let i = 0; i < 5; i++) {
    await dashboardPage.selectCity(i);
  }
  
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