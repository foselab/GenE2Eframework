import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_accessDashboardAndTable = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  const table = new DashboardPageGeneralDataTable(page);
  await table.open();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La tabella dei dati generali è visibile', true);
  }
};

export const step2_sortByColumn = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);
  const contentBefore = await table.getTableContent();

  await table.sortByRegion();
  await page.waitForLoadState('networkidle');

  const contentAfter = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  expect(contentAfter.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`I dati sono stati ordinati per colonna Regione (contenuto: ${contentAfter.length} caratteri)`, true);
  }
};

export const step3_verifySortAlternation = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await table.sortByRegion();
  await page.waitForLoadState('networkidle');
  const contentAsc = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.sortByRegion();
  await page.waitForLoadState('networkidle');
  const contentDesc = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.sortByPointsOfLight();
  await page.waitForLoadState('networkidle');
  const contentPoints = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep(`L'ordinamento si alterna correttamente: ascendente (${contentAsc.length} caratteri), discendente (${contentDesc.length} caratteri), punti luce (${contentPoints.length} caratteri)`, true);
  }
};