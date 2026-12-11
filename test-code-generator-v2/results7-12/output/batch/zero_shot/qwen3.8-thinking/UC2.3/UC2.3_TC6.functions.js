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

export const step2_quickNavigateToPage = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await table.navigateToNextPage();
  await page.waitForLoadState('networkidle');
  const contentNext = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.navigateToPageOne();
  await page.waitForLoadState('networkidle');
  const contentPageOne = await table.getTableContent();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep(`Selezione rapida applicata: pagina successiva (${contentNext.length} caratteri), pagina 1 (${contentPageOne.length} caratteri)`, true);
  }
};

export const step3_verifyQuickSelectionFunctionality = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  await expect(table.pageOneLink).toBeVisible({ timeout: 10000 });

  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`La funzionalità di selezione rapida è funzionante: tabella visibile, link pagina 1 accessibile, contenuto di ${content.length} caratteri`, true);
  }
};