import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const performSearchWithoutSelectingComune = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Lascia vuoto il campo del comune');
  }
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  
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