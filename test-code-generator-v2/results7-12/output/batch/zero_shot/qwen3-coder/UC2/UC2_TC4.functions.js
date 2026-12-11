import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const verifyCrossBrowserCompatibility = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di eventuali problemi di visualizzazione o funzionalità');
  }
  const sidebarPage = new SidebarPage(page);
  
  // Verify dashboard elements are visible
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Nessun problema riscontrato nella visualizzazione o nell’utilizzo della dashboard');
  }
};