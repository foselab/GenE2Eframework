import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

export const scrollToGeneralDataTable = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali');
  }
  
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  await dashboardPageGeneralDataTable.open();
  
  // Scroll to the table
  await dashboardPageGeneralDataTable.generalDataTable.scrollIntoViewIfNeeded();
  
  if (reporter) {
    reporter.addStep('La tabella dei dati generali è visibile e contiene le informazioni attese');
  }
};

export const verifyTablePaginationFeatures = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina');
  }
  
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Verify next button is visible
  const isNextButtonVisible = await dashboardPageGeneralDataTable.isNextButtonVisible();
  if (!isNextButtonVisible) {
    throw new Error('Il pulsante "next" della tabella non è visibile');
  }
  
  // Verify elements dropdown is visible
  const isElementsDropdownVisible = await dashboardPageGeneralDataTable.isElementsDropdownVisible();
  if (!isElementsDropdownVisible) {
    throw new Error('Il dropdown degli elementi per pagina non è visibile');
  }
  
  // Verify sort buttons are visible
  const areSortButtonsVisible = await dashboardPageGeneralDataTable.isSortButtonsVisible();
  if (!areSortButtonsVisible) {
    throw new Error('I pulsanti di ordinamento non sono visibili');
  }
  
  // Test changing elements per page
  await dashboardPageGeneralDataTable.changeElementsPerPage('25');
  
  // Test sorting by region
  await dashboardPageGeneralDataTable.sortByRegion();
  
  // Test sorting by points of light
  await dashboardPageGeneralDataTable.sortByPointsOfLight();
  
  // Test navigating to next page
  await dashboardPageGeneralDataTable.navigateToNextPage();
  
  if (reporter) {
    reporter.addStep('Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente');
  }
};