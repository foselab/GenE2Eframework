import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const verifyDefaultTableSettings = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione dashboard tramite il menù apposito', true);
  }
  await openDashboardAsAuthorizedUser(page, null);

  if (reporter) {
    reporter.addStep('Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', true);
  }
  const tablePage = new DashboardPageGeneralDataTable(page);
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
  const content = await tablePage.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', true);
  }
  await expect(tablePage.nextButton).toBeVisible({ timeout: 10000 });
  await tablePage.navigateToNextPage();
  await page.waitForLoadState('networkidle');
  await expect(tablePage.pageOneLink).toBeVisible({ timeout: 10000 });
  
  await tablePage.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle');
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
};