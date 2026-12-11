import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const performSearch = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona un comune e dei parametri di ricerca validi');
  }
  
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.open();
  await dashboardPage.selectComune(0);
  await dashboardPage.selectPod('SI');
  await dashboardPage.selectPanels('SI');
  await dashboardPage.selectLights('SI');
  
  if (reporter) {
    reporter.addStep('Conferma la ricerca');
  }
  
  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle');
  
  if (reporter) {
    reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati');
  }
  
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Visualizza i dettagli degli impianti di illuminazione');
  }
  
  const hasResults = await dashboardPage.hasResults();
  if (!hasResults) {
    throw new Error('Nessun risultato trovato dopo la ricerca');
  }
};