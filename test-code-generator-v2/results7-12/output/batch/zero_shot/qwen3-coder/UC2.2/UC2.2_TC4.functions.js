import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const performSearchWithMultipleCommunes = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona più comuni');
  }
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  
  // Select multiple comuni - assuming we can select more than one
  await dashboardPage.selectComune(0);
  await dashboardPage.selectComune(1); // Assuming there's a second option
  
  if (reporter) {
    reporter.addStep('Conferma la ricerca');
  }
  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle');
  
  if (reporter) {
    reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati per tutti i comuni selezionati');
  }
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
};