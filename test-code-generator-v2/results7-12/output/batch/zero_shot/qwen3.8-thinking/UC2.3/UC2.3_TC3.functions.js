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

export const step2_navigateBeyondAvailablePages = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  let navigated = 0;
  while (await table.isNextButtonVisible()) {
    await table.navigateToNextPage();
    await page.waitForLoadState('networkidle');
    navigated++;
    if (navigated > 10) {
      break;
    }
  }

  const nextVisible = await table.isNextButtonVisible();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Navigazione completata: ${navigated} pagine percorse, pulsante successivo visibile: ${nextVisible}, contenuto presente: ${content.length} caratteri`, true);
  }
};

export const step3_verifyTableState = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`La tabella mostra un contenuto valido di ${content.length} caratteri dopo la navigazione oltre le pagine disponibili`, true);
  }
};