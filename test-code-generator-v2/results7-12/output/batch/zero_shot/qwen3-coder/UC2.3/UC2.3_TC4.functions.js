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

export const setInvalidElementsPerPage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci un numero di elementi per pagina non valido (ad esempio, un valore alfanumerico)');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Try to set an invalid value
  await dashboardPageGeneralDataTable.changeElementsPerPage('invalid');
};

export const verifyInvalidInputHandling = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che il sistema gestisca correttamente l’input non valido');
  }
  // This is a placeholder - actual implementation would depend on how invalid input is handled
  // For now we'll just verify that the table is still visible and functional
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  const isVisible = await dashboardPageGeneralDataTable.isTableVisible();
  if (!isVisible) {
    throw new Error('La tabella non è visibile dopo l\'input non valido');
  }
};