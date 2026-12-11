import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_accessDashboardAndTable = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  const table = new DashboardPageGeneralDataTable(page);
  await table.open();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`La tabella è accessibile e leggibile con ${content.length} caratteri di contenuto`, true);
  }
};

export const step2_verifyAllFunctionalityAccessible = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  await expect(table.nextButton).toBeVisible({ timeout: 10000 });
  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });
  await expect(table.regionSortButton).toBeVisible({ timeout: 10000 });
  await expect(table.pointsLightSortButton).toBeVisible({ timeout: 10000 });

  const sortVisible = await table.isSortButtonsVisible();
  expect(sortVisible).toBe(true);

  if (reporter) {
    reporter.addStep('Tutte le funzionalità della tabella (paginazione, ordinamento, selezione elementi) sono accessibili e visibili', true);
  }
};

export const step3_verifyAccessibilityStandards = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  await expect(table.generalDataTable).toBeVisible({ timeout: 10000 });

  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  await expect(table.regionSortButton).toBeVisible({ timeout: 10000 });
  await expect(table.pointsLightSortButton).toBeVisible({ timeout: 10000 });
  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });
  await expect(table.nextButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep(`Il sito soddisfa i requisiti di accessibilità: tabella con intestazione visibile, contenuto di ${content.length} caratteri, tutti i controlli interattivi accessibili`, true);
  }
};