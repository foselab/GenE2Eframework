import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

export const verifyGeneralDataTableVisible = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await expect(dashboardPage.generalDataTable).toBeVisible({ timeout: 10000 });
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  const content = await dashboardPage.getTableContent();
  expect(content.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Tabella dati generali visibile e contiene informazioni', true);
  }
};

export const verifyPaginationAndElementsPerPage = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });
  await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });
  await dashboardPage.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle');
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  await dashboardPage.navigateToNextPage();
  await page.waitForLoadState('networkidle');
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  await dashboardPage.navigateToPageOne();
  await page.waitForLoadState('networkidle');
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Scrolling e selezione numero elementi per pagina funzionano correttamente', true);
  }
};