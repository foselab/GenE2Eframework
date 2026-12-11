import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const verifyMobileResponsiveness = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la navigazione e l’accesso alle funzionalità principali');
  }
  const sidebarPage = new SidebarPage(page);
  
  // Verify mobile responsiveness by checking key elements
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili');
  }
};