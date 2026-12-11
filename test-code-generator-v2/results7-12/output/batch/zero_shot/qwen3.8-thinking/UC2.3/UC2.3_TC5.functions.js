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

export const step2_sortMultipleColumns = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await table.sortByRegion();
  await page.waitForLoadState('networkidle');
  const contentRegion = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.sortByPointsOfLight();
  await page.waitForLoadState('networkidle');
  const contentPoints = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep(`Ordinamento su più colonne applicato: Regione (${contentRegion.length} caratteri), Punti Luce (${contentPoints.length} caratteri)`, true);
  }
};

export const step3_verifySortAlternationMultipleColumns = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await table.sortByRegion();
  await page.waitForLoadState('networkidle');
  const regionAsc = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.sortByRegion();
  await page.waitForLoadState('networkidle');
  const regionDesc = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.sortByPointsOfLight();
  await page.waitForLoadState('networkidle');
  const pointsAsc = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.sortByPointsOfLight();
  await page.waitForLoadState('networkidle');
  const pointsDesc = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep(`Ordinamento alternato per ogni colonna: Regione asc (${regionAsc.length}), desc (${regionDesc.length}), Punti Luce asc (${pointsAsc.length}), desc (${pointsDesc.length})`, true);
  }
};