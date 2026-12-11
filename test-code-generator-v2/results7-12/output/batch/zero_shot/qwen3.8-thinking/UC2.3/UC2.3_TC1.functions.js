import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_accessDashboard = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  if (reporter) {
    reporter.addStep('La sezione dashboard è stata visualizzata correttamente', true);
  }
};

export const step2_verifyTableVisible = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);
  await table.open();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`La tabella dei dati generali è visibile con ${content.length} caratteri di contenuto`, true);
  }
};

export const step3_verifyPaginationAndElementsPerPage = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.nextButton).toBeVisible({ timeout: 10000 });
  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });

  await table.navigateToNextPage();
  await page.waitForLoadState('networkidle');
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.navigateToPageOne();
  await page.waitForLoadState('networkidle');
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  await table.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle');
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Le funzionalità di paginazione e selezione del numero di elementi per pagina funzionano correttamente', true);
  }
};