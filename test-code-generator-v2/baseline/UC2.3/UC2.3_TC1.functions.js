import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

export const openDashboard = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await table.open();
  await expect(table.dataTable).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('La sezione dashboard mostra la tabella dei dati generali', true);
  }
};

export const verifyGeneralDataTable = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  await expect.poll(async () => (await table.getTableContent()).length, { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La tabella dei dati generali contiene le informazioni attese', true);
  }
};

export const verifyPaginationAndElementsPerPage = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.nextButton).toBeVisible({ timeout: 10000 });
  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });

  await table.navigateToNextPage();
  await expect(table.pageOneLink).toBeVisible({ timeout: 10000 });

  await table.navigateToPageOne();
  await table.changeElementsPerPage('25');

  await expect(table.elementsDropdown).toHaveValue('25', { timeout: 10000 });
  await expect.poll(async () => (await table.getTableContent()).length, { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La paginazione cambia pagina e il numero di elementi per pagina è impostato a 25', true);
  }
};
