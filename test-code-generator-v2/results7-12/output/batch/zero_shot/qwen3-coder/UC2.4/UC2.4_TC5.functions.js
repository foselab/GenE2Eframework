import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const searchAndSelectCityAndKPI = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Utilizza la funzione di ricerca per trovare i comuni desiderati');
  }
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  
  // Simulate searching for a city
  await dashboardPage.openCitySelector();
  // We'll just select the first available city as an example
  await dashboardPage.selectCityByIndex(0);
  
  if (reporter) {
    reporter.addStep('Seleziona il KPI desiderato tramite la funzione di filtro o ricerca');
  }
  await dashboardPage.selectKPI();
  
  if (reporter) {
    reporter.addStep('Conferma la richiesta cliccando sul pulsante');
  }
  const results = await dashboardPage.applyKPIAndVerify(10000);
  
  return results;
};