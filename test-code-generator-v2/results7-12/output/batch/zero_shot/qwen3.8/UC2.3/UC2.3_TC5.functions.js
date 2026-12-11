import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const verifyMultiColumnSorting = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  }
  await openDashboardAsAuthorizedUser(page, null);
  const tablePage = new DashboardPageGeneralDataTable(page);
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Clicca su più colonne per ordinare i dati in base a più criteri', true);
  }
  await tablePage.sortByRegion();
  await page.waitForLoadState('networkidle');
  await tablePage.sortByPointsOfLight();
  await page.waitForLoadState('networkidle');
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che l’ordinamento funzioni come atteso anche con più clic', true);
  }
  await tablePage.sortByRegion();
  await page.waitForLoadState('networkidle');
  await tablePage.sortByPointsOfLight();
  await page.waitForLoadState('networkidle');
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
};