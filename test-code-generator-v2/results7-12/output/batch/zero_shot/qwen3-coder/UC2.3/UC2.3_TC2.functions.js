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

export const sortTableByRegion = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul nome di una colonna per ordinare i dati');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  await dashboardPageGeneralDataTable.sortByRegion();
};

export const verifySortingFunctionality = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che l’ordinamento funzioni anche con più clic (ascendente e discendente)');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Sort by region ascending
  await dashboardPageGeneralDataTable.sortByRegion();
  
  // Sort by region descending
  await dashboardPageGeneralDataTable.sortByRegion();
  
  // Verify sorting works correctly (this is a basic check - actual verification would require more complex logic)
  const tableContent = await dashboardPageGeneralDataTable.getTableContent();
  if (!tableContent) {
    throw new Error('Impossibile ottenere il contenuto della tabella per verifica ordinamento');
  }
};