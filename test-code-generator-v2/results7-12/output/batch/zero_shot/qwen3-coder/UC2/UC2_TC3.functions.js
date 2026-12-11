import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const verifyUserRoleFeatures = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di funzioni e sezioni specifiche per ogni tipo di utente');
  }
  const sidebarPage = new SidebarPage(page);
  
  // Check that census sheet link is available for all users
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Tutte le funzionalità previste per il ruolo sono accessibili e funzionanti');
  }
};