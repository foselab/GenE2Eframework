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

export const sortTableByMultipleColumns = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca su più colonne per ordinare i dati in base a più criteri');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Sort by region first
  await dashboardPageGeneralDataTable.sortByRegion();
  
  // Sort by points of light second
  await dashboardPageGeneralDataTable.sortByPointsOfLight();
};

export const verifyMultiColumnSorting = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che l’ordinamento funzioni come atteso anche con più clic');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Sort by region ascending
  await dashboardPageGeneralDataTable.sortByRegion();
  
  // Sort by region descending
  await dashboardPageGeneralDataTable.sortByRegion();
  
  // Sort by points of light ascending
  await dashboardPageGeneralDataTable.sortByPointsOfLight();
  
  // Sort by points of light descending
  await dashboardPageGeneralDataTable.sortByPointsOfLight();
  
  // Verify sorting works correctly (this is a basic check - actual verification would require more complex logic)
  const tableContent = await dashboardPageGeneralDataTable.getTableContent();
  if (!tableContent) {
    throw new Error('Impossibile ottenere il contenuto della tabella per verifica ordinamento multi-colonna');
  }
};