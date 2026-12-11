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

export const verifyTableVisibilityAndPagination = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Verify table is visible
  const isVisible = await dashboardPageGeneralDataTable.isTableVisible();
  if (!isVisible) {
    throw new Error('La tabella dei dati generali non è visibile');
  }
  
  // Verify pagination controls are visible
  const nextButtonVisible = await dashboardPageGeneralDataTable.isNextButtonVisible();
  const elementsDropdownVisible = await dashboardPageGeneralDataTable.isElementsDropdownVisible();
  const sortButtonsVisible = await dashboardPageGeneralDataTable.isSortButtonsVisible();
  
  if (!nextButtonVisible || !elementsDropdownVisible || !sortButtonsVisible) {
    throw new Error('Alcuni controlli di paginazione o ordinamento non sono visibili');
  }
};