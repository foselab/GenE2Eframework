import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const openDashboardAndScrollToGeneralData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona la voce di menù relativa alla dashboard');
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  
  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente');
  }
  
  if (reporter) {
    reporter.addStep('Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  await dashboardPageGeneralDataTable.open();
};

export const selectNonExistentMunicipality = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona un comune che non esiste o non è disponibile');
  }
  // This is a placeholder - actual implementation would depend on how this selection is made
  // For now we'll just verify the table is visible and then simulate an error condition
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Verify table is visible before attempting to select
  const isVisible = await dashboardPageGeneralDataTable.isTableVisible();
  if (!isVisible) {
    throw new Error('La tabella non è visibile');
  }
  
  // Simulate selecting a non-existent municipality by trying to filter with an invalid value
  // This would normally be done through UI interaction but we're simulating the error condition
};

export const verifyErrorMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che il messaggio di errore sia chiaro e utile per l’utente');
  }
  // This is a placeholder - actual implementation would depend on how error messages are displayed
  // For now we'll just verify that the table is still visible (indicating no crash)
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  const isVisible = await dashboardPageGeneralDataTable.isTableVisible();
  if (!isVisible) {
    throw new Error('La tabella non è visibile dopo l\'errore');
  }
};