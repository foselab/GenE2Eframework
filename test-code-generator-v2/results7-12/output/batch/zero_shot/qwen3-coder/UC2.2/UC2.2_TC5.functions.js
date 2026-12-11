import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const performSearchWithMaximumParameters = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona il massimo numero di parametri disponibili');
  }
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  
  // Select a comune
  await dashboardPage.selectComune(0);
  
  // Select all available parameters
  await dashboardPage.selectPod('SI');
  await dashboardPage.selectPanels('SI');
  await dashboardPage.selectLights('SI');
  
  if (reporter) {
    reporter.addStep('Conferma la ricerca');
  }
  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle');
  
  if (reporter) {
    reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati in base a tutti i parametri');
  }
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
};