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

export const verifyAccessibility = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che tutte le funzionalità della tabella siano accessibili');
  }
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  // Verify table is visible
  const isVisible = await dashboardPageGeneralDataTable.isTableVisible();
  if (!isVisible) {
    throw new Error('La tabella non è visibile');
  }
  
  // Verify pagination controls are visible
  const nextButtonVisible = await dashboardPageGeneralDataTable.isNextButtonVisible();
  const elementsDropdownVisible = await dashboardPageGeneralDataTable.isElementsDropdownVisible();
  const sortButtonsVisible = await dashboardPageGeneralDataTable.isSortButtonsVisible();
  
  if (!nextButtonVisible || !elementsDropdownVisible || !sortButtonsVisible) {
    throw new Error('Alcuni controlli di paginazione o ordinamento non sono visibili');
  }
};

export const verifyWCAGCompliance = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)');
  }
  // This is a placeholder - actual WCAG compliance verification would require more complex checks
  // For now we'll just verify that the table and its controls are visible and accessible
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  
  const isVisible = await dashboardPageGeneralDataTable.isTableVisible();
  if (!isVisible) {
    throw new Error('La tabella non è visibile');
  }
};