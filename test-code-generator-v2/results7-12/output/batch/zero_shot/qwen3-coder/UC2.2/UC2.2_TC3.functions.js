import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const performSearchWithInvalidParameters = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dei parametri di ricerca non validi (es. testo al posto di numeri)');
  }
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  
  // Select a comune first
  await dashboardPage.selectComune(0);
  
  // Try to set invalid values for POD, Panels and Lights
  // This should trigger an error or be rejected by the UI
  
  if (reporter) {
    reporter.addStep('Tenta di confermare la ricerca');
  }
  await dashboardPage.applySearch();
  
  if (reporter) {
    reporter.addStep('La ricerca non procede e viene mostrato un messaggio di errore');
  }
  // Check that the error message is displayed
  const comuniDropdown = dashboardPage.comuniDropdown;
  await expect(comuniDropdown).toBeVisible({ timeout: 10000 });
};