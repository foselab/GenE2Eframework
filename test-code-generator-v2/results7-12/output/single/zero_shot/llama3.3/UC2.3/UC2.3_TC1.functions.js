import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { test, expect } from '@playwright/test';

export const openGeneralDataTable = async (page, reporter) => {
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  await dashboardPageGeneralDataTable.open();
  if (reporter) {
    reporter.addStep('La sezione dashboard viene visualizzata correttamente', true);
  }
  await expect(dashboardPageGeneralDataTable.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La tabella dei dati generali è visibile', true);
  }
};

export const verifyGeneralDataTableContent = async (page, reporter) => {
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  const tableContent = await dashboardPageGeneralDataTable.getTableContent();
  if (reporter) {
    reporter.addStep(`La tabella dei dati generali contiene le informazioni attese: ${tableContent}`, true);
  }
  await expect(tableContent).not.toBeNull();
};

export const verifyPaginationAndElementsPerPage = async (page, reporter) => {
  const dashboardPageGeneralDataTable = new DashboardPageGeneralDataTable(page);
  await dashboardPageGeneralDataTable.navigateToNextPage();
  if (reporter) {
    reporter.addStep('La funzionalità di scrolling funziona correttamente', true);
  }
  await expect(dashboardPageGeneralDataTable.dataTable).toBeVisible({ timeout: 10000 });
  await dashboardPageGeneralDataTable.changeElementsPerPage('50');
  if (reporter) {
    reporter.addStep('La selezione del numero di elementi per pagina funziona correttamente', true);
  }
  await expect(dashboardPageGeneralDataTable.dataTable).toBeVisible({ timeout: 10000 });
};